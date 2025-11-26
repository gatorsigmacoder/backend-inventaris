import { z } from "zod";

export const UpdateItemSchema = z.object({
  name: z.string().min(1, "Nama barang harus diisi"),
  stock: z.number().gte(1, "Stock harus diisi").positive("Stock harus positif"),
});

export type UpdateItemDto = z.infer<typeof UpdateItemSchema>;
