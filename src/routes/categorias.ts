import { Router } from "express";
import CategoriaController from "../controllers/CategoriasController";

const ROUTES = Router();

ROUTES.get("/", CategoriaController.getAllCategorias);
ROUTES.get("/:id", CategoriaController.getCategoriaById);
ROUTES.post("/", CategoriaController.createCategorias);
ROUTES.patch("/:id", CategoriaController.updateCategorias);
ROUTES.delete("/:id", CategoriaController.deleteCategorias);

export default ROUTES;
