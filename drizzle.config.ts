import { defineConfig } from "drizzle-kit";
import { dbConfig } from "./src/config/database.config";

export default defineConfig({
  out: "./src/drizzle", // folder dimana file migrasi akan disimpan
  schema: "./src/database/schemas.ts", // file schema Drizzle
  dialect: "postgresql",
  dbCredentials: {
    host: dbConfig.DB_HOST,
    port: dbConfig.DB_PORT,
    database: dbConfig.DB_NAME,
    user: dbConfig.DB_USER,
    password: dbConfig.DB_PASSWORD,
    ssl: false,
  },
});
