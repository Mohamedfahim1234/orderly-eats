import axios from "axios";
import { fallbackImages, type Dish, type Order } from "@/lib/data";
import type { User } from "@/lib/auth";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";
const TOKEN_KEY = "forkful-token";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export type AuthResponse = {
  user: User;
  token: string;
};

export const authApi = {
  register(data: { name: string; email: string; phone: string; password: string }) {
    return api.post<AuthResponse>("/auth/register", data).then((res) => res.data);
  },
  login(data: { email: string; password: string }) {
    return api.post<AuthResponse>("/auth/login", data).then((res) => res.data);
  },
  adminLogin(data: { email: string; password: string }) {
    return api.post<AuthResponse>("/auth/admin-login", data).then((res) => res.data);
  },
  me() {
    return api.get<User>("/auth/me").then((res) => res.data);
  },
};

export const menuApi = {
  list(includeUnavailable = false) {
    return api
      .get<Dish[]>("/menu", { params: { includeUnavailable } })
      .then((res) => res.data.map(withLocalImage));
  },
  create(data: Omit<Dish, "id" | "rating"> & { available?: boolean }) {
    return api.post<Dish>("/menu", data).then((res) => withLocalImage(res.data));
  },
  update(id: string, data: Omit<Dish, "id" | "rating"> & { available?: boolean }) {
    return api.put<Dish>(`/menu/${id}`, data).then((res) => withLocalImage(res.data));
  },
  remove(id: string) {
    return api.delete(`/menu/${id}`);
  },
};

export const ordersApi = {
  mine() {
    return api.get<Order[]>("/orders/mine").then((res) => res.data);
  },
  all() {
    return api.get<Order[]>("/orders").then((res) => res.data);
  },
  create(data: {
    items: { dishId: string; qty: number }[];
    pickupAt: string;
    paymentMethod: "cash" | "online";
    couponCode?: string;
    customerNotes?: string;
  }) {
    return api.post<Order>("/orders", data).then((res) => res.data);
  },
  updateStatus(id: string, status: Order["status"]) {
    return api.patch<Order>(`/orders/${id}/status`, { status }).then((res) => res.data);
  },
};

export const couponsApi = {
  mine() {
    return api.get<User["coupons"]>("/coupons/mine").then((res) => res.data);
  },
};

export const adminApi = {
  dashboard() {
    return api.get("/admin/dashboard").then((res) => res.data);
  },
  customers() {
    return api.get("/admin/customers").then((res) => res.data);
  },
  analytics() {
    return api.get("/admin/analytics").then((res) => res.data);
  },
};

function withLocalImage(dish: Dish): Dish {
  return {
    ...dish,
    image: dish.image || fallbackImages[dish.id] || fallbackImages["pizza-margherita"],
  };
}

