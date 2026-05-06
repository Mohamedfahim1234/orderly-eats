import React, { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { OrderStatus, Order } from "@/lib/data";
import { ordersApi } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  Package, 
  AlertCircle, 
  XCircle,
  ChevronRight,
  TrendingUp,
  ListFilter,
  User,
  Phone,
  MapPin,
  CreditCard,
  History,
  Printer,
  MoreVertical,
  Wallet
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/orders")({
  component: OrdersManager,
});

const STATUS_ORDER: OrderStatus[] = ["received", "preparing", "ready", "picked-up", "completed"];

function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  React.useEffect(() => {
    ordersApi.all().then(setOrders).catch(console.error);
  }, []);

  const filteredOrders = filter === "all" ? orders : orders.filter(o => o.status === filter);

  const updateStatus = async (orderId: string, status: OrderStatus) => {
    try {
      const updated = await ordersApi.updateStatus(orderId, status);
      setOrders(orders.map(o => o.id === orderId ? updated : o));
      toast.success(`Order status updated to ${status.replace("-", " ")}`);
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(updated);
      }
    } catch {
      toast.error("Could not update order status");
    }
  };

  const openDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const getStatusLabel = (s: string) => s === "picked-up" ? "Picked Up" : s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Order Management</h1>
          <p className="text-muted-foreground mt-1 text-lg">Process and track customer preorders in real-time</p>
        </div>
        <div className="flex items-center gap-2 bg-card p-1.5 rounded-2xl shadow-soft border border-border/40 overflow-x-auto max-w-full">
          {([...STATUS_ORDER, "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === f ? "bg-primary text-primary-foreground shadow-warm" : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              {getStatusLabel(f)}
            </button>
          ))}
        </div>
      </div>

      <Card className="rounded-[2.5rem] border-none shadow-soft overflow-hidden bg-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-secondary/30 text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-secondary/20 transition-colors group">
                    <td className="px-6 py-5 font-mono text-sm font-bold text-primary">{order.id}</td>
                    <td className="px-6 py-5 text-sm font-bold">Alex Morgan</td>
                    <td className="px-6 py-5 text-xs text-muted-foreground">{order.items.length} Items</td>
                    <td className="px-6 py-5 font-bold tabular-nums">${order.total.toFixed(2)}</td>
                    <td className="px-6 py-5"><OrderStatusBadge status={order.status} /></td>
                    <td className="px-6 py-5 text-xs text-muted-foreground">
                      {new Date(order.placedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="rounded-lg text-[10px] font-bold uppercase h-8"
                          onClick={() => openDetails(order)}
                        >
                          Details
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                              <MoreVertical size={14} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl p-1 shadow-premium border-none min-w-[140px]">
                            <DropdownMenuItem className="rounded-lg text-[10px] font-bold uppercase tracking-widest px-3 py-2 cursor-pointer" onClick={() => updateStatus(order.id, "cancelled")}>
                              <XCircle size={14} className="mr-2 text-destructive" /> Cancel Order
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] flex flex-col p-0 rounded-[2.5rem] border-none shadow-premium bg-card/95 backdrop-blur-xl overflow-hidden">
          {selectedOrder && (
            <div className="flex flex-col h-full overflow-hidden">
              <DialogHeader className="p-8 pb-4 border-b border-border/40">
                <div className="flex items-center justify-between w-full">
                  <div>
                    <DialogTitle className="font-display text-2xl flex items-center gap-3">
                      Order {selectedOrder.id}
                      <OrderStatusBadge status={selectedOrder.status} />
                    </DialogTitle>
                    <DialogDescription className="mt-1">
                      Placed on {new Date(selectedOrder.placedAt).toLocaleDateString()} at {new Date(selectedOrder.placedAt).toLocaleTimeString()}
                    </DialogDescription>
                  </div>
                  <Button variant="outline" className="rounded-xl h-10 border-primary/20 text-primary">
                    <Printer size={16} className="mr-2" /> Print Receipt
                  </Button>
                </div>
              </DialogHeader>

              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <User size={14} /> Customer Details
                      </h4>
                      <div className="p-4 rounded-2xl bg-secondary/30 space-y-3">
                        <p className="text-sm font-bold">Alex Morgan</p>
                        <p className="text-xs flex items-center gap-2 text-muted-foreground"><Phone size={12} /> (555) 010-2024</p>
                        <p className="text-xs flex items-center gap-2 text-muted-foreground"><MapPin size={12} /> Pickup at Gastronomy Lane</p>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <Package size={14} /> Order Items
                      </h4>
                      <div className="space-y-3">
                        {selectedOrder.items.map((item, idx) => {
                          return (
                            <div key={idx} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="h-7 w-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{item.qty}</span>
                                <span className="text-sm font-medium">{item.name}</span>
                              </div>
                              <span className="text-sm font-mono tabular-nums">${((item.price || 0) * item.qty).toFixed(2)}</span>
                            </div>
                          );
                        })}
                        <div className="pt-3 border-t border-border/40 flex items-center justify-between">
                          <span className="text-sm font-bold uppercase tracking-widest">Total Amount</span>
                          <span className="text-xl font-bold font-display text-primary">${selectedOrder.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <Wallet size={14} /> Payment Information
                      </h4>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="h-8 w-12 rounded-lg bg-secondary flex items-center justify-center font-bold text-[10px] uppercase">Cash</div>
                        <p className="font-medium text-muted-foreground">Cash on Pickup</p>
                      </div>
                    </section>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <History size={14} /> Order Progress
                      </h4>
                      <div className="space-y-2">
                        {STATUS_ORDER.map((step, idx) => {
                          const currentIdx = STATUS_ORDER.indexOf(selectedOrder.status);
                          const isCompleted = idx <= currentIdx;
                          const isNext = idx === currentIdx + 1;
                          const isCurrent = idx === currentIdx;

                          return (
                            <div 
                              key={step} 
                              className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                                isCurrent ? "bg-primary/5 border-primary/20 shadow-sm" : 
                                isCompleted ? "bg-secondary/10 border-transparent opacity-60" : 
                                isNext ? "bg-card border-border cursor-pointer hover:border-primary/40 hover:bg-primary/5 group" : 
                                "bg-card border-border/40 opacity-40 grayscale"
                              }`}
                              onClick={() => (isNext || isCurrent) && updateStatus(selectedOrder.id, step)}
                            >
                              <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                isCompleted ? "bg-primary text-white" : "bg-secondary text-muted-foreground"
                              }`}>
                                {isCompleted ? <CheckCircle2 size={14} /> : idx + 1}
                              </div>
                              <span className={`text-[10px] font-bold uppercase tracking-widest flex-1 ${
                                isCurrent ? "text-primary" : "text-muted-foreground"
                              }`}>
                                {getStatusLabel(step)}
                              </span>
                              {isNext && (
                                <ChevronRight size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {selectedOrder.status === "cancelled" && (
                      <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive text-center">
                        <XCircle size={20} className="mx-auto mb-2" />
                        <p className="text-xs font-bold uppercase tracking-widest">Order Cancelled</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <DialogFooter className="p-8 pt-4 border-t border-border/40 bg-card/30">
                <Button variant="ghost" onClick={() => setIsDetailsOpen(false)} className="rounded-xl h-11 px-8">Close Details</Button>
                {selectedOrder.status !== "completed" && selectedOrder.status !== "cancelled" && (
                  <Button 
                    className="rounded-xl h-11 px-8 shadow-warm bg-gradient-warm"
                    onClick={() => {
                      const nextIdx = STATUS_ORDER.indexOf(selectedOrder.status) + 1;
                      if (nextIdx < STATUS_ORDER.length) {
                        updateStatus(selectedOrder.id, STATUS_ORDER[nextIdx]);
                      }
                    }}
                  >
                    Advance to {getStatusLabel(STATUS_ORDER[STATUS_ORDER.indexOf(selectedOrder.status) + 1] || "")}
                  </Button>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles = {
    received: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    preparing: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    ready: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    "picked-up": "bg-primary/10 text-primary border-primary/20",
    completed: "bg-success/10 text-success border-success/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  };
  
  const displayLabel = status === "picked-up" ? "Picked Up" : status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border ${styles[status]}`}>
      {displayLabel}
    </span>
  );
}

