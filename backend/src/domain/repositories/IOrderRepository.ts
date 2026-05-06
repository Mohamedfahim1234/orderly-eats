import { Order, OrderStatus } from "../entities/Order";

export interface IOrderRepository {
  findByUserId(userId: number): Promise<Order[]>;
  findAll(): Promise<Order[]>;
  findById(id: string): Promise<Order | null>;
  create(order: Order): Promise<Order>;
  updateStatus(id: string, status: OrderStatus): Promise<Order>;
}

