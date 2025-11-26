import dotenv from "dotenv";
dotenv.config();

export const serverConfig = {
  APP_PORT: Number(process.env.APP_PORT || 3000),
  NODE_ENV: process.env.NODE_ENV || "development",
};
