import { jwtConfig } from "../../../../config/jwt.config";
import { db } from "../../../../database/client";
import { users } from "../../../../database/schemas";
import { refreshTokens } from "../../../../database/schemas";
import { UserStatus } from "../../../../enums/user.enum";
import { RegisterDto } from "../dtos/register.dto";
import bcrypt from "bcrypt";
import { eq, or } from "drizzle-orm";
import jwt from "jsonwebtoken";
import {
  LoginResult,
  RegisResult,
} from "../../../../interfaces/auth.interface";
import { log } from "console";
import { LoginDto } from "../dtos/login.dto";
import { HttpStatus } from "../../../../utils/http-status.util";

export class AuthService {
  async register(payload: RegisterDto): Promise<RegisResult> {
    // Cek apakah email sudah digunakan
    const existingUser = await db
      .select()
      .from(users)
      .where(
        or(eq(users.email, payload.email), eq(users.username, payload.username))
      )
      .limit(1);

    if (existingUser.length > 0) {
      return {
        success: false,
        message: "Username atau email sudah digunakan",
        code: HttpStatus.BAD_REQUEST.code,
      };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // Simpan user
    const newUser = await db
      .insert(users)
      .values({
        name: payload.name,
        username: payload.username,
        email: payload.email,
        password: hashedPassword,
        status: UserStatus.ACTIVE,
      })
      .returning();

    const { password, ...data } = newUser[0];
    return {
      success: true,
      message: HttpStatus.CREATED.message,
      code: HttpStatus.CREATED.code,
      data,
    };
  }

  async login(payload: LoginDto): Promise<LoginResult> {
    try {
      const { email, password } = payload;

      const user = await db.query.users.findFirst({
        where: or(
          eq(users.email, payload.email),
          eq(users.username, payload.email)
        ),
      });

      if (!user) {
        return {
          success: false,
          code: 401,
          message: "Invalid credentials",
        };
      }

      const passwordValid = await bcrypt.compare(password, user.password);
      if (!passwordValid) {
        return {
          success: false,
          code: 401,
          message: "Invalid credentials",
        };
      }

      const accessPayload = {
        id: user.id,
        email: user.email,
        username: user.username,
      };

      const refreshPayload = {
        id: user.id,
      };

      log(jwtConfig.JWT_ACCESS_EXPIRES_IN);
      const accessToken = jwt.sign(accessPayload, jwtConfig.JWT_ACCESS_SECRET, {
        expiresIn: jwtConfig.JWT_ACCESS_EXPIRES_IN,
      });

      const refreshToken = jwt.sign(
        refreshPayload,
        jwtConfig.JWT_REFRESH_SECRET,
        {
          expiresIn: jwtConfig.JWT_REFRESH_EXPIRES_IN,
        }
      );

      await db.insert(refreshTokens).values({
        token: refreshToken,
        user_id: user.id,
        expires_at: new Date(
          Date.now() + jwtConfig.JWT_REFRESH_EXPIRES_IN * 1000
        ),
      });

      return {
        success: true,
        code: 200,
        message: "Login berhasil",
        data: {
          access_token: accessToken,
          refresh_token: refreshToken,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        code: 500,
        message: error.message || "Internal server error",
      };
    }
  }

  async refreshToken(oldRefreshToken: string): Promise<LoginResult> {
    try {
      // verifikasi refresh token
      const payload = jwt.verify(
        oldRefreshToken,
        jwtConfig.JWT_REFRESH_SECRET
      ) as { id: string };

      const result = await db.transaction(async (tx) => {
        const stored = await tx.query.refreshTokens.findFirst({
          where: eq(refreshTokens.token, oldRefreshToken),
        });

        if (!stored) {
          throw new Error("Token tidak terdaftar");
        }

        const user = await tx.query.users.findFirst({
          where: eq(users.id, payload.id),
        });

        if (!user) {
          throw new Error("User tidak ditemukan");
        }

        const accessPayload = {
          id: user?.id,
          email: user?.email,
          username: user?.username,
        };

        const refreshPayload = {
          id: user?.id,
        };

        // generate token baru (rotasi)
        const newAccessToken = jwt.sign(
          accessPayload,
          jwtConfig.JWT_ACCESS_SECRET,
          {
            expiresIn: jwtConfig.JWT_ACCESS_EXPIRES_IN,
          }
        );

        const newRefreshToken = jwt.sign(
          refreshPayload,
          jwtConfig.JWT_REFRESH_SECRET,
          {
            expiresIn: jwtConfig.JWT_REFRESH_EXPIRES_IN,
          }
        );

        // simpan refresh token baru, hapus yang lama
        await tx
          .delete(refreshTokens)
          .where(eq(refreshTokens.token, oldRefreshToken));

        await tx.insert(refreshTokens).values({
          token: newRefreshToken,
          user_id: payload.id,
          expires_at: new Date(
            Date.now() + jwtConfig.JWT_REFRESH_EXPIRES_IN * 1000
          ),
        });

        return {
          newAccessToken,
          newRefreshToken,
        };
      });

      return {
        success: true,
        code: 200,
        message: "Berhasil membuat refresh token",
        data: {
          access_token: result.newAccessToken ?? "",
          refresh_token: result.newRefreshToken ?? "",
        },
      };
    } catch (err: any) {
      return {
        success: false,
        code: 500,
        message: err.message || "Internal server error",
      };
    }
  }
}
