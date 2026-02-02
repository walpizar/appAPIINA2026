import { Request, Response } from "express";

export class AuthController {
  // login and register methods would go here

  static login = async (req: Request, res: Response) => {
    try {
      //manejo de errores
    } catch (error) {
      return res.status(500).json({ message: "Error al autenticarse." });
    }
  };
}
