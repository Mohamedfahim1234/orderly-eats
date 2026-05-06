import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrderTracker } from "@/components/OrderTracker";
import { type Order } from "@/lib/data";
import { ordersApi } from "@/lib/api";
import { cartActions } from "@/lib/cart-store";
import { RefreshCw, ShoppingBag, History, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Your orders — Forkful" },
      { name: "description", content: "Track active and previous Forkful orders in real-time." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate({ to: "/auth" });
    }
  }, [user, isLoading]);

  useEffect(() => {
    if (user) {
      ordersApi.mine().then(setOrders).catch(console.error);
    }
  }, [user]);

  if (isLoading || !user) return null;

  const active = orders.filter((o) => o.status !== "completed");
  const previous = orders.filter((o) => o.status === "completed");

  function reorder(orderId: string) {
    const o = orders.find((x) => x.id === orderId);
    if (!o) return;
    o.items.forEach((i) => cartActions.add(i.dishId, i.qty));
    navigate({ to: "/cart" });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-10">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            Your orders
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Live status updates. We text you the moment it's ready for pickup.
          </p>
        </header>

        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <ShoppingBag size={20} />
              </div>
              <h2 className="font-display text-2xl font-semibold">Active Orders</h2>
            </div>
            
            {active.length === 0 ? (
              <div className="rounded-[2.5rem] bg-secondary/30 p-12 text-center border-2 border-dashed border-border/60">
                <p className="text-muted-foreground text-lg mb-6">No active orders right now.</p>
                <Link to="/menu">
                  <Button className="rounded-full px-8 h-12 shadow-warm text-base">
                    Browse the menu <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid gap-6">
                {active.map((o) => (
                  <article key={o.id} className="rounded-[2.5rem] bg-card shadow-soft border border-border/40 p-6 sm:p-8 animate-fade-up">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                            {o.id}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold">
                          Pickup at{" "}
                          {new Date(o.pickupAt).toLocaleTimeString(undefined, {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </h3>
                        <p className="text-muted-foreground mt-1">
                          {o.items
                            .map((i) => `${i.qty}× ${i.name}`)
                            .join(" · ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-3xl font-bold tabular-nums text-primary">${o.total}</span>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Paid via Card</p>
                      </div>
                    </div>
                    <OrderTracker status={o.status} />
                  </article>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-2xl bg-secondary text-muted-foreground flex items-center justify-center">
                <History size={20} />
              </div>
              <h2 className="font-display text-2xl font-semibold">Previous Orders</h2>
            </div>
            
            <div className="grid gap-4">
              {previous.map((o) => (
                <div
                  key={o.id}
                  className="group flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-card shadow-card border border-border/40 p-5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-success/10 text-success font-bold text-lg shadow-inner">
                      ✓
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-mono text-[10px] font-bold text-muted-foreground">{o.id}</span>
                        <span className="text-[10px] font-bold text-success uppercase tracking-widest">Delivered</span>
                      </div>
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">
                        {o.items
                          .map((i) => `${i.qty}× ${i.name}`)
                          .join(", ")}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                        {new Date(o.placedAt).toLocaleDateString(undefined, {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold font-display tabular-nums">${o.total}</span>
                    <Button
                      onClick={() => reorder(o.id)}
                      size="sm"
                      variant="secondary"
                      className="rounded-full px-4 font-bold text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                    >
                      <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Reorder
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
