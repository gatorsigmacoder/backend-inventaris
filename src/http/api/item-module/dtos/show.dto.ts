import { z } from "zod";

export const showItemSchema = z.object({
  id: z.string().min(1, "Parameter ID harus diisi"),
});

export type ShowItemDto = z.infer<typeof showItemSchema>;
