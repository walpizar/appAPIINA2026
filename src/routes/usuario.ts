import { UsuarioController } from "../controllers/UsuarioController";
import { Router } from "express";

const ROUTES = Router();

ROUTES.post("/", UsuarioController.createUsuarios);

export default ROUTES;
