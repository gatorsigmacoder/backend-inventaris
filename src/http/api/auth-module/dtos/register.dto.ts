import { z } from "zod";

export const RegisterSchema = z.object({
  name: z.string().min(3, "Name harus memiliki panjang minimal 3 karakter"),
  username: z
    .string()
    .min(3, "Username harus memiliki panjang minimal 3 karakter")
    .regex(
      /^[a-z0-9._-]+$/,
      "Username tidak boleh berisi huruf kapital, spasi dan simbol"
    ),
  email: z.email("Format email salah"),
  password: z
    .string()
    .min(8, "Password harus memiliki panjang minimal 8 karakter")
    .regex(/[A-Z]/, "Password harus berisi huruf kapital")
    .regex(/[0-9]/, "Password harus berisi angka")
    .regex(/[@$!%*?&#]/, "Password harus berisi simbol"),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
