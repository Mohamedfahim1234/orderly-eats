import { AdminService } from "../../../application/use-cases/admin/AdminService";
import { AuthService } from "../../../application/use-cases/auth/AuthService";
import { CouponService } from "../../../application/use-cases/coupons/CouponService";
import { MenuService } from "../../../application/use-cases/menu/MenuService";
import { OrderService } from "../../../application/use-cases/orders/OrderService";
import { TypeOrmCouponRepository } from "./TypeOrmCouponRepository";
import { TypeOrmMenuRepository } from "./TypeOrmMenuRepository";
import { TypeOrmOrderRepository } from "./TypeOrmOrderRepository";
import { TypeOrmUserRepository } from "./TypeOrmUserRepository";

const users = new TypeOrmUserRepository();
const coupons = new TypeOrmCouponRepository();
const menu = new TypeOrmMenuRepository();
const orders = new TypeOrmOrderRepository();

export const services = {
  auth: new AuthService(users, coupons),
  coupons: new CouponService(coupons),
  menu: new MenuService(menu),
  orders: new OrderService(orders, menu, users, coupons),
  admin: new AdminService(users, orders),
};
