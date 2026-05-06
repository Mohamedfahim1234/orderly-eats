import { Request, Response } from "express";
import { OrderStatus } from "../../domain/entities/Order";
import { services } from "../../infrastructure/database/repositories/Container";
import { AuthenticatedRequest } from "../middleware/auth.middleware";

export class OrdersController {
  static async mine(req: Request, res: Response) {
    res.json(await services.orders.mine((req as AuthenticatedRequest).user.id));
  }

  static async create(req: Request, res: Response) {
    res.status(201).json(await services.orders.create((req as AuthenticatedRequest).user.id, req.body));
  }

  static async all(_req: Request, res: Response) {
    res.json(await services.orders.all());
  }

  static async updateStatus(req: Request, res: Response) {
    res.json(await services.orders.updateStatus(String(req.params.id), req.body.status as OrderStatus));
  }
}
