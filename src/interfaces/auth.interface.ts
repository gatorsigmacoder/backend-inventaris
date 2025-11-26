import { users } from "../database/schemas";
import { UserStatus } from "../enums/user.enum";

export interface LoginResultSuccess {
  success: true;
  code: number;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
  };
}

export interface LoginResultError {
  success: false;
  code: number;
  message: string;
  error?: any;
}

export type LoginResult = LoginResultSuccess | LoginResultError;

export interface RegisResultSuccess {
  success: true;
  code: number;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    username: string;
    status: "active" | "inactive" | null;
    created_at: Date;
    updated_at: Date;
  };
}

export interface RegisResultError {
  success: false;
  code: number;
  message: string;
  error?: any;
}

export type RegisResult = RegisResultSuccess | RegisResultError;
