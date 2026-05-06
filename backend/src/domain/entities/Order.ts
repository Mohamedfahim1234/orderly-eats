export type OrderStatus = "received" | "preparing" | "ready" | "picked-up" | "completed" | "cancelled";
export type PaymentMethod = "cash" | "online";

export interface OrderItem {
  dishId: string;
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  userId: number;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  couponCode?: string | null;
  customerNotes?: string | null;
  placedAt: string;
  pickupAt: string;
}

