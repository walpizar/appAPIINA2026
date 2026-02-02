import { Router } from "express";
import { AuthController } from "../controllers/AuthController";

const ROUTES = Router();

ROUTES.post("/login", AuthController.login);

export default ROUTES;
