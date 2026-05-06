import { ICouponRepository } from "../../../domain/repositories/ICouponRepository";

export class CouponService {
  constructor(private coupons: ICouponRepository) {}

  mine(userId: number) {
    return this.coupons.findByUserId(userId);
  }
}
