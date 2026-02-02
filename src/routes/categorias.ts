import { Router } from "express";
import CategoriaController from "../controllers/CategoriasController";
import { validateRequest } from "../middleware/validateRequest";
import { createUpdateCategoriaDto } from "../dtos/CategoriaDto";
import { IdParamDto } from "../dtos/IdParamDto";

const ROUTES = Router();

ROUTES.get("/", CategoriaController.getAllCategorias);
ROUTES.get(
  "/:id",
  //checkJWT,
  //cjeckRole(["ADMIN", "USER"]),
  validateRequest({ params: IdParamDto }),
  CategoriaController.getCategoriaById,
);
ROUTES.post(
  "/",
  validateRequest({ body: createUpdateCategoriaDto }),
  CategoriaController.createCategorias,
);
ROUTES.patch(
  "/:id",
  validateRequest({ params: IdParamDto, body: createUpdateCategoriaDto }),
  CategoriaController.updateCategorias,
);

ROUTES.delete(
  "/:id",
  validateRequest({ params: IdParamDto }),
  CategoriaController.deleteCategorias,
);

export default ROUTES;
