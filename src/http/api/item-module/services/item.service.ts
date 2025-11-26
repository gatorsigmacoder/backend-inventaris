import { and, asc, desc, eq, gte, ilike, lte } from "drizzle-orm";
import { db } from "../../../../database/client";
import { items } from "../../../../database/schemas";
import { GetAllItemQueryDto } from "../dtos/query.dto";
import { StoreItemDto } from "../dtos/store.dto";
import { log } from "console";
import { UpdateItemDto } from "../dtos/update.dto";

export class ItemService {
  async create(payload: StoreItemDto) {
    const newItem = await db
      .insert(items)
      .values({
        name: payload.name,
        stock: payload.stock,
      })
      .returning();

    return newItem[0];
  }

  async getAll(filter: GetAllItemQueryDto) {
    const { name, created_from, created_to, page, limit, order_by, order_dir } =
      filter;

    const offset = (page - 1) * limit;

    const col = order_by ? (items as any)[order_by] : items.created_at;
    const result = await db
      .select()
      .from(items)
      .where(
        and(
          name ? ilike(items.name, `%${name}%`) : undefined,
          created_from
            ? gte(items.created_at, new Date(created_from))
            : undefined,
          created_to ? lte(items.created_at, new Date(created_to)) : undefined
        )
      )
      .limit(limit)
      .offset(offset)
      .orderBy(
        order_by
          ? order_dir === "desc"
            ? desc(col)
            : asc(col)
          : desc(items.created_at)
      );

    const total = result.length;
    const totalPages = Math.ceil(total / limit);

    return { result, total, totalPages, page, limit };
  }

  async getById(itemId: string) {
    if (itemId === ":id") {
      return null;
    }

    const result = await db.query.items.findFirst({
      where: eq(items.id, itemId),
    });

    return result;
  }

  async update(itemId: string, payload: UpdateItemDto) {
    const { name, stock } = payload;
    if (itemId === ":id") {
      return null;
    }

    const result = await db
      .update(items)
      .set({
        name,
        stock,
      })
      .where(eq(items.id, itemId))
      .returning();

    return result[0];
  }
}
