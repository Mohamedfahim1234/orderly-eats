import { useSyncExternalStore } from "react";

export type CartItem = { dishId: string; qty: number };

type CartState = {
  items: CartItem[];
  coupon: string | null;
};

let state: CartState = { items: [], coupon: null };
const listeners = new Set<() => void>();

const STORAGE_KEY = "forkful-cart-v1";

if (typeof window !== "undefined") {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        coupon: parsed.coupon || null,
      };
    }
  } catch {
    /* ignore */
  }
}

function persist() {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }
}

function emit() {
  persist();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const getSnapshot = () => state;
const getServerSnapshot = () => ({ items: [], coupon: null }) as CartState;

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const cartActions = {
  add(dishId: string, qty = 1) {
    const existing = state.items.find((i) => i.dishId === dishId);
    state = {
      ...state,
      items: existing
        ? state.items.map((i) => (i.dishId === dishId ? { ...i, qty: i.qty + qty } : i))
        : [...state.items, { dishId, qty }],
    };
    emit();
  },
  setQty(dishId: string, qty: number) {
    state = {
      ...state,
      items:
        qty <= 0
          ? state.items.filter((i) => i.dishId !== dishId)
          : state.items.map((i) => (i.dishId === dishId ? { ...i, qty } : i)),
    };
    emit();
  },
  remove(dishId: string) {
    state = { ...state, items: state.items.filter((i) => i.dishId !== dishId) };
    emit();
  },
  clear() {
    state = { items: [], coupon: null };
    emit();
  },
  setCoupon(code: string | null) {
    state = { ...state, coupon: code };
    emit();
  },
};

export function cartCount(s: CartState) {
  return s.items.reduce((n, i) => n + i.qty, 0);
}
