import { Repository } from "typeorm";
import { User } from "../../../domain/entities/User";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { AppDataSource } from "../../../config/data-source";
import { UserOrmEntity } from "../entities/UserOrmEntity";
import { userMapper } from "../mappers/OrmMappers";

export class TypeOrmUserRepository implements IUserRepository {
  private repo: Repository<UserOrmEntity> = AppDataSource.getRepository(UserOrmEntity);

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.repo.findOneBy({ email });
    return row ? userMapper.toDomain(row) : null;
  }

  async findById(id: number): Promise<User | null> {
    const row = await this.repo.findOneBy({ id });
    return row ? userMapper.toDomain(row) : null;
  }

  async findCustomers(): Promise<User[]> {
    const rows = await this.repo.find({ where: { role: "user" }, order: { createdAt: "DESC" } });
    return rows.map(userMapper.toDomain);
  }

  async create(user: Omit<User, "id" | "createdAt">): Promise<User> {
    return userMapper.toDomain(await this.repo.save(this.repo.create(user)));
  }

  async save(user: User): Promise<User> {
    return userMapper.toDomain(await this.repo.save(userMapper.toOrm(user)));
  }
}

