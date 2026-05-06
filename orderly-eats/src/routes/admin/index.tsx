import React, { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { adminApi } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Users,
  ShoppingBag,
  DollarSign,
  Clock,
  Package,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const [dashboard, setDashboard] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    adminApi.dashboard().then(setDashboard).catch(() => setDashboard(null));
  }, []);

  const stats = dashboard?.stats;
  const recentOrders = dashboard?.recentOrders ?? [];
  const revenue = Number(stats?.revenue ?? 0);
  const dailyTarget = 50000;
  const goalPercent = Math.min(Math.round((revenue / dailyTarget) * 100), 100);
  const remaining = Math.max(dailyTarget - revenue, 0);

  function exportReport() {
    const rows = [
      ["Metric", "Value"],
      ["Revenue", revenue.toFixed(2)],
      ["Orders", String(stats?.orders ?? 0)],
      ["Customers", String(stats?.customers ?? 0)],
      ["Active Orders", String(stats?.activeOrders ?? 0)],
      [],
      ["Recent Order", "Status", "Items", "Total"],
      ...recentOrders.map((order: any) => [
        order.id,
        order.status,
        String(order.items?.length ?? 0),
        Number(order.total ?? 0).toFixed(2),
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell: string | number) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `forkful-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported");
  }

  function createAnnouncement() {
    toast.success("Announcement created", {
      description: "Your announcement is ready to publish from settings.",
    });
  }

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1 text-lg">Key performance indicators and recent activity</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl" onClick={exportReport}>
            Export Report
          </Button>
          <Button className="rounded-xl shadow-warm bg-gradient-warm" onClick={createAnnouncement}>
            New Announcement
          </Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Revenue" value={`$${revenue.toFixed(2)}`} icon={DollarSign} color="text-blue-500" />
        <StatCard label="Orders" value={String(stats?.orders ?? 0)} icon={ShoppingBag} color="text-purple-500" />
        <StatCard label="Customers" value={String(stats?.customers ?? 0)} icon={Users} color="text-success" />
        <StatCard label="Active Orders" value={String(stats?.activeOrders ?? 0)} icon={Clock} color="text-amber-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-soft overflow-hidden">
          <CardHeader>
            <CardTitle className="font-display">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentOrders.map((order: any) => (
                <div key={order.id} className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">
                    <Package size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">
                      Order <span className="text-primary">{order.id}</span> is {String(order.status).replace("-", " ")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.items?.length ?? 0} items - ${Number(order.total ?? 0).toFixed(2)}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="rounded-xl" onClick={() => navigate({ to: "/admin/orders" })}>
                    View
                  </Button>
                </div>
              ))}
              {recentOrders.length === 0 && (
                <p className="text-sm text-muted-foreground">No recent activity yet.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2.5rem] border-none shadow-soft bg-slate-900 text-white overflow-hidden">
          <CardHeader>
            <CardTitle className="font-display text-2xl text-white">Daily Goal</CardTitle>
            <CardDescription className="text-slate-400">Target: $50,000 revenue</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative h-40 w-40 flex items-center justify-center">
              <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="283" strokeDashoffset="42" className="text-white/10" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (283 * goalPercent) / 100} strokeLinecap="round" className="text-primary" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold font-display">{goalPercent}%</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-8 w-full text-center">
              <div>
                <p className="text-2xl font-bold">${(revenue / 1000).toFixed(1)}k</p>
                <p className="text-[10px] uppercase font-bold text-slate-400">Earned</p>
              </div>
              <div>
                <p className="text-2xl font-bold">${(remaining / 1000).toFixed(1)}k</p>
                <p className="text-[10px] uppercase font-bold text-slate-400">Remaining</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color }: any) {
  return (
    <Card className="rounded-3xl border-none shadow-soft overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-300`}>
            <Icon size={24} />
          </div>
        </div>
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-bold mt-1 font-display tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}
