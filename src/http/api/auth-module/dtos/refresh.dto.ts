import { z } from "zod";

export const RefreshSchema = z.object({
  refresh_token: z.string().min(1, "Refresh token diperlukan"),
});

export type LoginDto = z.infer<typeof RefreshSchema>;
