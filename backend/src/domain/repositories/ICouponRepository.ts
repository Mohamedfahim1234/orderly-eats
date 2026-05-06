import { Coupon } from "../entities/Coupon";

export interface ICouponRepository {
  findByUserId(userId: number): Promise<Coupon[]>;
  findActiveByCode(userId: number, code: string): Promise<Coupon | null>;
  create(coupon: Omit<Coupon, "id">): Promise<Coupon>;
  save(coupon: Coupon): Promise<Coupon>;
}

