import { Request, Response } from "express";
import { services } from "../../infrastructure/database/repositories/Container";
import { AuthenticatedRequest } from "../middleware/auth.middleware";

export class CouponsController {
  static async mine(req: Request, res: Response) {
    res.json(await services.coupons.mine((req as AuthenticatedRequest).user.id));
  }
}

