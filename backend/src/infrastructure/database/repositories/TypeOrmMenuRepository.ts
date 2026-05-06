import { Repository } from "typeorm";
import { MenuItem } from "../../../domain/entities/MenuItem";
import { IMenuRepository } from "../../../domain/repositories/IMenuRepository";
import { AppDataSource } from "../../../config/data-source";
import { MenuItemOrmEntity } from "../entities/MenuItemOrmEntity";
import { menuMapper } from "../mappers/OrmMappers";

export class TypeOrmMenuRepository implements IMenuRepository {
  private repo: Repository<MenuItemOrmEntity> = AppDataSource.getRepository(MenuItemOrmEntity);

  async findAll(includeUnavailable = false): Promise<MenuItem[]> {
    const rows = await this.repo.find({
      where: includeUnavailable ? {} : { available: true },
      order: { category: "ASC", name: "ASC" },
    });
    return rows.map(menuMapper.toDomain);
  }

  async findById(id: string): Promise<MenuItem | null> {
    const row = await this.repo.findOneBy({ id });
    return row ? menuMapper.toDomain(row) : null;
  }

  async save(item: MenuItem): Promise<MenuItem> {
    return menuMapper.toDomain(await this.repo.save(menuMapper.toOrm(item)));
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete({ id });
  }
}

