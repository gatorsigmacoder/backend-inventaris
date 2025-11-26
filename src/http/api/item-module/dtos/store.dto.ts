import { z } from "zod";

export const StoreItemSchema = z.object({
  name: z.string().min(1, "Nama barang harus diisi"),
  stock: z.number().gte(1, "Stock harus diisi").positive("Stock harus positif"),
});

export type StoreItemDto = z.infer<typeof StoreItemSchema>;
