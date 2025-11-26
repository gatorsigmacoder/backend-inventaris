import { Router } from "express";
import { AuthController } from "../http/api/auth-module/controllers/auth.controller";
import { ItemController } from "../http/api/item-module/controllers/item.controller";
import { authenticateJWT } from "../http/middlewares/auth.middleware";

const api = Router();
const authController = new AuthController();
const itemController = new ItemController();

api.post("/auth/register", (req, res) => authController.register(req, res));
api.post("/auth/login", (req, res) => authController.login(req, res));
api.post("/auth/refresh", (req, res) => authController.refresh(req, res));

api.post("/items", authenticateJWT, (req, res) =>
  itemController.store(req, res)
);
api.get("/items", authenticateJWT, (req, res) =>
  itemController.index(req, res)
);
api.get("/items/:id", authenticateJWT, (req, res) =>
  itemController.show(req, res)
);
api.put("/items/:id", authenticateJWT, (req, res) =>
  itemController.update(req, res)
);

export default api;
