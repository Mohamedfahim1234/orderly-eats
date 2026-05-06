import React, { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { adminApi } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Search, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Calendar,
  Gift,
  Award,
  TrendingUp,
  UserCheck
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/admin/customers")({
  component: CustomerManagement,
});

const mockCustomers = [
  { name: "Alex Morgan", email: "alex@example.com", phone: "(555) 010-2024", orders: 12, spend: 345.50, tier: "Gold", lastOrder: "2024-04-21" },
  { name: "Marcus Lee", email: "marcus@lee.com", phone: "(555) 042-3030", orders: 15, spend: 512.00, tier: "VIP", lastOrder: "2024-04-22" },
  { name: "Priya Shah", email: "priya@shah.net", phone: "(555) 098-7654", orders: 5, spend: 89.20, tier: "Silver", lastOrder: "2024-04-18" },
  { name: "James Wilson", email: "james@w.co", phone: "(555) 012-3456", orders: 2, spend: 34.50, tier: "Bronze", lastOrder: "2024-04-12" },
  { name: "Sarah Chen", email: "sarah@chen.io", phone: "(555) 055-1234", orders: 8, spend: 120.40, tier: "Silver", lastOrder: "2024-04-15" },
];

function CustomerManagement() {
  const [customers, setCustomers] = useState(mockCustomers);

  useEffect(() => {
    adminApi.customers().then(setCustomers).catch(() => setCustomers(mockCustomers));
  }, []);

  return (
    <div className="space-y-10 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Customer Base</h1>
          <p className="text-muted-foreground mt-1 text-lg">Manage your users and loyalty programs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl h-12 px-6">
            <Mail size={18} className="mr-2" /> Broadcast Offer
          </Button>
          <Button className="rounded-xl shadow-warm bg-gradient-warm h-12 px-6">
             Export Users
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsMini label="Total Customers" value={String(customers.length)} icon={Users} />
        <StatsMini label="Repeat Customers" value={String(customers.filter((c) => c.orders > 1).length)} icon={TrendingUp} />
        <StatsMini label="New This Month" value={String(customers.length)} icon={Award} />
        <StatsMini label="Active Now" value={String(customers.filter((c) => c.orders > 0).length)} icon={UserCheck} />
      </div>

      <Card className="rounded-[2.5rem] border-none shadow-soft overflow-hidden bg-card">
        <CardHeader className="border-b border-border/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input 
                type="text" 
                placeholder="Search customers..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border-none text-sm focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-secondary/50 text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4 text-center">Orders</th>
                  <th className="px-6 py-4 text-center">Total Spend</th>
                  <th className="px-6 py-4">Loyalty Tier</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {customers.map((u, i) => (
                  <tr key={i} className="hover:bg-secondary/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-warm flex items-center justify-center text-white font-bold text-xs shadow-warm">
                          {u.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold">{u.name}</p>
                          <p className="text-[10px] text-muted-foreground">ID: #C-{1000 + i}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium flex items-center gap-1.5"><Mail size={12} className="text-muted-foreground" /> {u.email}</p>
                        <p className="text-xs font-medium flex items-center gap-1.5"><Phone size={12} className="text-muted-foreground" /> {u.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-center">{u.orders}</td>
                    <td className="px-6 py-4 text-sm font-bold text-center tabular-nums">${u.spend.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                        u.tier === 'VIP' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 
                        u.tier === 'Gold' ? 'bg-primary/10 text-primary border-primary/20' : 
                        'bg-secondary text-muted-foreground border-border/40'
                      }`}>
                        {u.tier}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-xl"><MoreHorizontal size={16} /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-2xl p-2 shadow-premium border-none min-w-[160px]">
                          <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer">
                            <UserCheck size={14} className="mr-2" /> View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer">
                            <Gift size={14} className="mr-2" /> Assign Coupon
                          </DropdownMenuItem>
                          <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer text-destructive focus:text-destructive">
                            Block Access
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsMini({ label, value, icon: Icon }: any) {
  return (
    <div className="p-6 rounded-[2rem] bg-card border border-border/40 shadow-soft flex items-center gap-4">
      <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary">
        <Icon size={24} />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold font-display">{value}</p>
      </div>
    </div>
  );
}
