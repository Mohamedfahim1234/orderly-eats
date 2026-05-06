import React, { useEffect } from "react";
import { createFileRoute, useNavigate, Outlet } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { ShieldAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        navigate({ to: "/admin-login" });
      } else if (user.role !== "admin") {
        navigate({ to: "/" });
      }
    }
  }, [user, isLoading]);

  if (isLoading || user?.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center animate-pulse">
          <ShieldAlert className="mx-auto h-12 w-12 text-primary/50 mb-4" />
          <p className="text-muted-foreground font-medium">Verifying access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 dark:bg-slate-950/50">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function StatCard({ label, value, trend, icon: Icon, color }: any) {
  return (
    <Card className="rounded-3xl border-none shadow-soft overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-300`}>
            <Icon size={24} />
          </div>
          {trend && (
            <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full">{trend}</span>
          )}
        </div>
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-bold mt-1 font-display tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}

function OrderStatusBadge({ status }: { status: "received" | "preparing" | "ready" | "completed" | "cancelled" }) {
  const styles = {
    received: "bg-blue-500/10 text-blue-600",
    preparing: "bg-purple-500/10 text-purple-600",
    ready: "bg-primary/10 text-primary",
    completed: "bg-success/10 text-success",
    cancelled: "bg-destructive/10 text-destructive",
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
}
