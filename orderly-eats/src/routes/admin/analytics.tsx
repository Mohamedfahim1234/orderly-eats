import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign, ShoppingBag, Users } from "lucide-react";

export const Route = createFileRoute("/admin/analytics")({
  component: AnalyticsPage,
});

const revenueData = [
  { name: "Mon", revenue: 4200, orders: 120 },
  { name: "Tue", revenue: 3800, orders: 110 },
  { name: "Wed", revenue: 5400, orders: 155 },
  { name: "Thu", revenue: 4900, orders: 140 },
  { name: "Fri", revenue: 7200, orders: 210 },
  { name: "Sat", revenue: 8500, orders: 245 },
  { name: "Sun", revenue: 6800, orders: 190 },
];

const topItems = [
  { name: "Margherita Pizza", sales: 420, color: "var(--primary)" },
  { name: "Tonkotsu Ramen", sales: 380, color: "#9333ea" },
  { name: "Salmon Poke", sales: 310, color: "#3b82f6" },
  { name: "Power Bowl", sales: 240, color: "#10b981" },
  { name: "Vanilla Cold Brew", sales: 180, color: "#f59e0b" },
];

function AnalyticsPage() {
  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="font-display text-4xl font-bold tracking-tight">Business Analytics</h1>
        <p className="text-muted-foreground mt-1 text-lg">In-depth performance tracking and growth trends</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <InsightCard label="Revenue Growh" value="+24.5%" trend="up" />
        <InsightCard label="New Customers" value="+12.8%" trend="up" />
        <InsightCard label="Order Cancellations" value="-4.2%" trend="down" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-premium p-8">
          <CardHeader className="px-0 pt-0 mb-8">
            <CardTitle className="font-display text-2xl flex items-center justify-between">
              Revenue & Order Trends
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Revenue</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Orders</span>
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: "var(--muted-foreground)" }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: "var(--muted-foreground)" }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: "1rem", 
                    border: "none", 
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                    fontSize: "12px",
                    fontWeight: "700"
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="var(--primary)" 
                  strokeWidth={4} 
                  dot={{ r: 4, strokeWidth: 2, fill: "#fff" }} 
                  activeDot={{ r: 6, strokeWidth: 0 }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="var(--muted-foreground)" 
                  strokeWidth={2} 
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-[2.5rem] border-none shadow-premium p-8">
          <CardHeader className="px-0 pt-0 mb-8">
            <CardTitle className="font-display text-2xl">Best Sellers</CardTitle>
            <CardDescription>Top performing dishes this week</CardDescription>
          </CardHeader>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topItems} layout="vertical">
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: "var(--muted-foreground)" }} 
                  width={100}
                />
                <Tooltip cursor={{ fill: "rgba(0,0,0,0.02)" }} />
                <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={20}>
                  {topItems.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
            {topItems.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold">{item.name}</span>
                </div>
                <span className="text-xs font-mono font-bold">{item.sales} units</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function InsightCard({ label, value, trend }: any) {
  return (
    <div className="p-6 rounded-[2rem] bg-card border border-border/40 shadow-soft">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
      <div className="flex items-center justify-between">
        <p className="text-3xl font-bold font-display">{value}</p>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${
          trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
        }`}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend === 'up' ? 'High' : 'Low'}
        </div>
      </div>
    </div>
  );
}
