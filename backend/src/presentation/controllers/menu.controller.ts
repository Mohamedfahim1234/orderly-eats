import { Request, Response } from "express";
import { services } from "../../infrastructure/database/repositories/Container";

export class MenuController {
  static async list(req: Request, res: Response) {
    res.json(await services.menu.list(req.query.includeUnavailable === "true"));
  }

  static async get(req: Request, res: Response) {
    res.json(await services.menu.get(String(req.params.id)));
  }

  static async create(req: Request, res: Response) {
    res.status(201).json(await services.menu.upsert(req.body));
  }

  static async update(req: Request, res: Response) {
    res.json(await services.menu.upsert(req.body, String(req.params.id)));
  }

  static async delete(req: Request, res: Response) {
    await services.menu.delete(String(req.params.id));
    res.status(204).send();
  }
}
