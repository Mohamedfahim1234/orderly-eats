import { Coupon } from "./Coupon";

export type UserRole = "user" | "admin";
export type LoyaltyTier = "Bronze" | "Silver" | "Gold" | "VIP";

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  passwordHash: string;
  role: UserRole;
  totalOrders: number;
  rewardProgress: number;
  loyaltyTier: LoyaltyTier;
  createdAt?: Date;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  totalOrders: number;
  loyaltyTier: LoyaltyTier;
  rewardProgress: number;
  coupons: Coupon[];
}
