import { Request, Response } from "express";
import { getZodError } from "../../../../utils/request.util";
import { StoreItemSchema } from "../dtos/store.dto";
import { HttpStatus } from "../../../../utils/http-status.util";
import { ItemService } from "../services/item.service";
import { getAllItemQuerySchema } from "../dtos/query.dto";
import { showItemSchema } from "../dtos/show.dto";
import { UpdateItemSchema } from "../dtos/update.dto";
import { activityLogger } from "../../../../utils/logger.util";

const itemService = new ItemService();
export class ItemController {
  async index(req: Request, res: Response) {
    const validate = getAllItemQuerySchema.safeParse(req.query);

    if (!validate.success) {
      const errors = getZodError(validate.error);

      return res.error(
        HttpStatus.BAD_REQUEST.code,
        HttpStatus.BAD_REQUEST.message,
        errors
      );
    }
    const query = validate.data;
    const { result, total, totalPages, page, limit } = await itemService.getAll(
      query
    );

    const metaData = {
      total,
      total_pages: totalPages,
      page,
      limit,
    };
    return res.success(
      HttpStatus.OK.code,
      HttpStatus.OK.message,
      result,
      metaData
    );
  }

  async store(req: Request, res: Response) {
    const validate = StoreItemSchema.safeParse(req.body);

    if (!validate.success) {
      const errors = getZodError(validate.error);

      return res.error(
        HttpStatus.BAD_REQUEST.code,
        HttpStatus.BAD_REQUEST.message,
        errors
      );
    }

    const parsedBody = validate.data;

    const item = await itemService.create(parsedBody);

    return res.success(
      HttpStatus.CREATED.code,
      HttpStatus.CREATED.message,
      item
    );
  }

  async show(req: Request, res: Response) {
    const params = showItemSchema.parse(req.params);

    const id = params.id;
    const result = await itemService.getById(id);
    if (!result) {
      return res.success(
        HttpStatus.NOT_FOUND.code,
        HttpStatus.NOT_FOUND.message
      );
    }

    return res.success(HttpStatus.OK.code, HttpStatus.OK.message, result);
  }

  async update(req: Request, res: Response) {
    const params = showItemSchema.parse(req.params);
    const validate = UpdateItemSchema.safeParse(req.body);

    if (!validate.success) {
      const errors = getZodError(validate.error);

      return res.error(
        HttpStatus.BAD_REQUEST.code,
        HttpStatus.BAD_REQUEST.message,
        errors
      );
    }

    const id = params.id;
    const payload = validate.data;
    const result = await itemService.update(id, payload);
    if (!result) {
      return res.success(
        HttpStatus.NOT_FOUND.code,
        HttpStatus.NOT_FOUND.message
      );
    }

    const printData = JSON.stringify(result, null, 2);
    activityLogger.info("Update Item!");
    activityLogger.info(`Item yang terupdate : \n${printData}`);

    return res.success(
      HttpStatus.CREATED.code,
      HttpStatus.CREATED.message,
      result
    );
  }
}
