import { z } from "zod";

export const getAllItemQuerySchema = z.object({
  name: z.string().optional(),
  created_from: z.string().optional(),
  created_to: z.string().optional(),
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).optional().default(10),
  order_by: z.enum(["name", "stock", "created_at"]).optional(),
  order_dir: z.enum(["asc", "desc"]).optional(),
});

export type GetAllItemQueryDto = z.infer<typeof getAllItemQuerySchema>;
