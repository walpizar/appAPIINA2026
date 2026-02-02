import { Request, Response } from "express";
export class UsuarioController {
  // user-related methods would go here

  static createUsuarios = async (req: Request, res: Response) => {
    try {
    } catch (error) {
      return res.status(500).json({ message: "Error al crear la categoría" });
    }
  };
}
