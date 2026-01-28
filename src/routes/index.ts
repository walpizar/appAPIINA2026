import { Router } from "express";
import categorias from "./categorias";

const ROUTES = Router();

ROUTES.use("/categorias", categorias);
ROUTES.use("/clientes", categorias);
ROUTES.use("/productos", categorias);

export default ROUTES;
