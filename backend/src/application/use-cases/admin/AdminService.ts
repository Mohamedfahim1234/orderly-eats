import { IOrderRepository } from "../../../domain/repositories/IOrderRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";

export class AdminService {
  constructor(private users: IUserRepository, private orders: IOrderRepository) {}

  async dashboard() {
    const [customers, orders] = await Promise.all([this.users.findCustomers(), this.orders.findAll()]);
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    return {
      stats: {
        revenue,
        orders: orders.length,
        customers: customers.length,
        activeOrders: orders.filter((order) => !["completed", "cancelled"].includes(order.status)).length,
      },
      recentOrders: orders.slice(0, 8),
    };
  }

  async customers() {
    const [customers, orders] = await Promise.all([this.users.findCustomers(), this.orders.findAll()]);
    return customers.map((user) => {
      const userOrders = orders.filter((order) => order.userId === user.id);
      return {
        id: String(user.id),
        name: user.name,
        email: user.email,
        phone: user.phone,
        orders: userOrders.length,
        spend: userOrders.reduce((sum, order) => sum + order.total, 0),
        tier: user.loyaltyTier,
        lastOrder: userOrders[0]?.placedAt ?? null,
      };
    });
  }

  async analytics() {
    const orders = await this.orders.findAll();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days.map((name, index) => {
      const dayOrders = orders.filter((order) => new Date(order.placedAt).getDay() === index);
      return {
        name,
        revenue: dayOrders.reduce((sum, order) => sum + order.total, 0),
        orders: dayOrders.length,
      };
    });
  }
}
