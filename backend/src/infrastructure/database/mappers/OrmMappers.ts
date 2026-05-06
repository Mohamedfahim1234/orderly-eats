import { Coupon } from "../../../domain/entities/Coupon";
import { MenuItem } from "../../../domain/entities/MenuItem";
import { Order } from "../../../domain/entities/Order";
import { User } from "../../../domain/entities/User";
import { CouponOrmEntity } from "../entities/CouponOrmEntity";
import { MenuItemOrmEntity } from "../entities/MenuItemOrmEntity";
import { OrderOrmEntity } from "../entities/OrderOrmEntity";
import { UserOrmEntity } from "../entities/UserOrmEntity";

export const userMapper = {
  toDomain(row: UserOrmEntity): User {
    return { ...row };
  },
  toOrm(user: User): UserOrmEntity {
    return Object.assign(new UserOrmEntity(), user);
  },
};

export const couponMapper = {
  toDomain(row: CouponOrmEntity): Coupon {
    return { ...row };
  },
  toOrm(coupon: Coupon): CouponOrmEntity {
    return Object.assign(new CouponOrmEntity(), coupon);
  },
};

export const menuMapper = {
  toDomain(row: MenuItemOrmEntity): MenuItem {
    return { ...row };
  },
  toOrm(item: MenuItem): MenuItemOrmEntity {
    return Object.assign(new MenuItemOrmEntity(), item);
  },
};

export const orderMapper = {
  toDomain(row: OrderOrmEntity): Order {
    return { ...row };
  },
  toOrm(order: Order): OrderOrmEntity {
    return Object.assign(new OrderOrmEntity(), order);
  },
};

