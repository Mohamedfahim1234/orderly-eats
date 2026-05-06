import { Repository } from "typeorm";
import { Order, OrderStatus } from "../../../domain/entities/Order";
import { IOrderRepository } from "../../../domain/repositories/IOrderRepository";
import { AppDataSource } from "../../../config/data-source";
import { AppError } from "../../../shared/errors/AppError";
import { OrderOrmEntity } from "../entities/OrderOrmEntity";
import { orderMapper } from "../mappers/OrmMappers";

export class TypeOrmOrderRepository implements IOrderRepository {
  private repo: Repository<OrderOrmEntity> = AppDataSource.getRepository(OrderOrmEntity);

  async findByUserId(userId: number): Promise<Order[]> {
    const rows = await this.repo.find({ where: { userId }, order: { placedAt: "DESC" } });
    return rows.map(orderMapper.toDomain);
  }

  async findAll(): Promise<Order[]> {
    const rows = await this.repo.find({ order: { placedAt: "DESC" } });
    return rows.map(orderMapper.toDomain);
  }

  async findById(id: string): Promise<Order | null> {
    const row = await this.repo.findOneBy({ id });
    return row ? orderMapper.toDomain(row) : null;
  }

  async create(order: Order): Promise<Order> {
    return orderMapper.toDomain(await this.repo.save(orderMapper.toOrm(order)));
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.repo.findOneBy({ id });
    if (!order) throw new AppError("Order not found", 404);
    order.status = status;
    return orderMapper.toDomain(await this.repo.save(order));
  }
}

