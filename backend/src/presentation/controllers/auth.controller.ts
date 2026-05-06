import { Request, Response } from "express";
import { services } from "../../infrastructure/database/repositories/Container";
import { AuthenticatedRequest } from "../middleware/auth.middleware";

export class AuthController {
  static async register(req: Request, res: Response) {
    res.status(201).json(await services.auth.register(req.body));
  }

  static async login(req: Request, res: Response) {
    res.json(await services.auth.login(req.body, "user"));
  }

  static async adminLogin(req: Request, res: Response) {
    res.json(await services.auth.login(req.body, "admin"));
  }

  static async me(req: Request, res: Response) {
    res.json(await services.auth.currentUser((req as AuthenticatedRequest).user.id));
  }
}
