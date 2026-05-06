import { Coupon } from "../../../domain/entities/Coupon";
import { OrderItem, OrderStatus, PaymentMethod } from "../../../domain/entities/Order";
import { ICouponRepository } from "../../../domain/repositories/ICouponRepository";
import { IMenuRepository } from "../../../domain/repositories/IMenuRepository";
import { IOrderRepository } from "../../../domain/repositories/IOrderRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { AppError } from "../../../shared/errors/AppError";
import { optionalString, requiredString } from "../../../shared/utils/validators";

export class OrderService {
  constructor(
    private orders: IOrderRepository,
    private menu: IMenuRepository,
    private users: IUserRepository,
    private coupons: ICouponRepository,
  ) {}

  mine(userId: number) {
    return this.orders.findByUserId(userId);
  }

  all() {
    return this.orders.findAll();
  }

  async create(userId: number, input: Record<string, unknown>) {
    const rawItems = Array.isArray(input.items) ? input.items : [];
    if (rawItems.length === 0) throw new AppError("items are required", 400);

    const items: OrderItem[] = [];
    for (const raw of rawItems as Array<Record<string, unknown>>) {
      const dishId = requiredString(raw.dishId, "dishId");
      const qty = Number(raw.qty);
      if (!Number.isInteger(qty) || qty <= 0) throw new AppError("qty must be a positive integer", 400);
      const dish = await this.menu.findById(dishId);
      if (!dish || !dish.available) throw new AppError(`Dish ${dishId} is unavailable`, 400);
      items.push({ dishId, name: dish.name, price: dish.price, qty });
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const couponCode = optionalString(input.couponCode);
    const coupon = couponCode ? await this.coupons.findActiveByCode(userId, couponCode) : null;
    const discount = coupon ? calculateDiscount(coupon, subtotal) : 0;
    const tax = roundMoney((subtotal - discount) * 0.08);
    const total = roundMoney(subtotal - discount + tax);
    const pickupAt = requiredString(input.pickupAt, "pickupAt");
    const paymentMethod = (input.paymentMethod === "online" ? "online" : "cash") as PaymentMethod;

    const order = await this.orders.create({
      id: createOrderId(),
      userId,
      items,
      subtotal,
      discount,
      tax,
      total,
      status: "received",
      paymentMethod,
      couponCode: coupon?.code ?? null,
      customerNotes: optionalString(input.customerNotes) ?? null,
      placedAt: new Date().toISOString(),
      pickupAt,
    });

    if (coupon) {
      coupon.status = "used";
      await this.coupons.save(coupon);
    }

    const user = await this.users.findById(userId);
    if (user) {
      user.totalOrders += 1;
      user.rewardProgress = (user.rewardProgress + 20) % 100;
      user.loyaltyTier = user.totalOrders >= 20 ? "VIP" : user.totalOrders >= 10 ? "Gold" : user.totalOrders >= 5 ? "Silver" : "Bronze";
      await this.users.save(user);
      if (user.totalOrders % 5 === 0) {
        await this.coupons.create({
          userId,
          code: `THANKYOU${user.totalOrders}`,
          discountType: "percentage",
          discountValue: 20,
          expiryDate: "2026-12-31",
          status: "active",
          minOrder: null,
        });
      }
    }

    return order;
  }

  updateStatus(id: string, status: OrderStatus) {
    return this.orders.updateStatus(id, status);
  }
}

function calculateDiscount(coupon: Coupon, subtotal: number) {
  if (coupon.minOrder && subtotal < coupon.minOrder) throw new AppError(`Minimum order of $${coupon.minOrder} required`, 400);
  return coupon.discountType === "percentage"
    ? roundMoney((subtotal * coupon.discountValue) / 100)
    : Math.min(coupon.discountValue, subtotal);
}

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

function createOrderId() {
  return `FK-${Date.now().toString().slice(-6)}`;
}
