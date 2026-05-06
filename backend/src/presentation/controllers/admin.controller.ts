import { Request, Response } from "express";
import { services } from "../../infrastructure/database/repositories/Container";

export class AdminController {
  static async dashboard(_req: Request, res: Response) {
    res.json(await services.admin.dashboard());
  }

  static async customers(_req: Request, res: Response) {
    res.json(await services.admin.customers());
  }

  static async analytics(_req: Request, res: Response) {
    res.json(await services.admin.analytics());
  }
}

