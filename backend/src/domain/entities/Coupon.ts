export type CouponStatus = "active" | "used" | "expired";
export type DiscountType = "percentage" | "fixed";

export interface Coupon {
  id: string;
  userId: number;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  expiryDate: string;
  status: CouponStatus;
  minOrder?: number | null;
}

