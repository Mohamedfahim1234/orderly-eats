import { MenuItem } from "../entities/MenuItem";

export interface IMenuRepository {
  findAll(includeUnavailable?: boolean): Promise<MenuItem[]>;
  findById(id: string): Promise<MenuItem | null>;
  save(item: MenuItem): Promise<MenuItem>;
  delete(id: string): Promise<void>;
}

