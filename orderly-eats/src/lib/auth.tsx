import React, { useState, useEffect, createContext, useContext } from "react";
import { authApi, clearToken, getToken, setToken } from "@/lib/api";

export type Role = "user" | "admin" | null;

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  expiryDate: string;
  status: "active" | "used" | "expired";
  minOrder?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  totalOrders: number;
  loyaltyTier: "Bronze" | "Silver" | "Gold" | "VIP";
  rewardProgress: number; // 0-100
  coupons: Coupon[];
}

interface AuthContextType {
  user: User | null;
  login: (role: Role, email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    refreshUser().finally(() => setIsLoading(false));
  }, []);

  const refreshUser = async () => {
    if (!getToken()) {
      setUser(null);
      return;
    }
    const currentUser = await authApi.me();
    setUser(currentUser);
    localStorage.setItem("orderly_user", JSON.stringify(currentUser));
  };

  const login = async (role: Role, email: string, password: string) => {
    setIsLoading(true);
    try {
      const result = role === "admin"
        ? await authApi.adminLogin({ email, password })
        : await authApi.login({ email, password });
      setToken(result.token);
      setUser(result.user);
      localStorage.setItem("orderly_user", JSON.stringify(result.user));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: any) => {
    setIsLoading(true);
    try {
      const result = await authApi.register({
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });
      setToken(result.token);
      setUser(result.user);
      localStorage.setItem("orderly_user", JSON.stringify(result.user));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    clearToken();
    localStorage.removeItem("orderly_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, refreshUser, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
