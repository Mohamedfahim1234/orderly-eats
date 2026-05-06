import { Coupon } from "../../domain/entities/Coupon";
import { PublicUser, User } from "../../domain/entities/User";

export function toPublicUser(user: User, coupons: Coupon[] = []): PublicUser {
  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    totalOrders: user.totalOrders,
    loyaltyTier: user.loyaltyTier,
    rewardProgress: user.rewardProgress,
    coupons,
  };
}

