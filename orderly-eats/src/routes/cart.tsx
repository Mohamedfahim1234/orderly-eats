import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QuantitySelector } from "@/components/QuantitySelector";
import { cartActions, useCart } from "@/lib/cart-store";

import { ArrowRight, Tag, Trash2, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { menuApi } from "@/lib/api";
import { Dish } from "@/lib/data";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — Forkful" },
      { name: "description", content: "Review your preorder and continue to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const cart = useCart();

  useEffect(() => {
    if (user?.role === "admin") {
      navigate({ to: "/admin" });
    }
  }, [user]);

  const [coupon, setCoupon] = useState(cart.coupon ?? "");
  const [applied, setApplied] = useState(!!cart.coupon);

  const [menu, setMenu] = useState<Dish[]>([]);

  useEffect(() => {
    menuApi.list().then(setMenu).catch(console.error);
  }, []);

  const items = cart.items.map((i) => {
    const dish = menu.find((d) => d.id === i.dishId);
    return {
      ...i,
      dish,
    };
  }).filter(i => i.dish); // Remove items whose dishes are not found

  const subtotal = items.reduce((s, i) => s + (i.dish?.price || 0) * i.qty, 0);
  const discount = applied ? Math.min(subtotal * 0.1, 5) : 0;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + tax;

  function applyCoupon() {
    if (coupon.trim()) {
      cartActions.setCoupon(coupon.trim());
      setApplied(true);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-2">
          Your cart
        </h1>
        <p className="text-muted-foreground mb-10">
          {items.length === 0
            ? "Nothing here yet — find something you love."
            : `${items.reduce((n, i) => n + i.qty, 0)} item${items.reduce((n, i) => n + i.qty, 0) > 1 ? "s" : ""} · cooked fresh on pickup`}
        </p>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-card shadow-card p-12 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-secondary text-muted-foreground mb-4">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="font-display text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Browse the menu and add a dish to get started.
            </p>
            <Link
              to="/menu"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-gradient-warm hover:text-primary-foreground transition-all"
            >
              Browse the menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-3">
              {items.map((i) => (
                <div
                  key={i.dishId}
                  className="flex gap-4 items-center rounded-3xl bg-card shadow-card p-4 hover:shadow-warm transition-shadow animate-fade-in"
                >
                  <img
                    src={i.dish?.image}
                    alt={i.dish?.name}
                    className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold truncate">{i.dish?.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{i.dish?.description}</p>
                    <p className="mt-1 font-semibold tabular-nums">${i.dish?.price}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <QuantitySelector
                      value={i.qty}
                      onChange={(v) => cartActions.setQty(i.dishId, v)}
                      size="sm"
                    />
                    <button
                      onClick={() => cartActions.remove(i.dishId)}
                      className="text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-24 h-fit space-y-4">
              <div className="rounded-3xl bg-card shadow-card p-6">
                <h3 className="font-display text-lg font-semibold">Order summary</h3>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="tabular-nums">${subtotal.toFixed(2)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-success">
                      <dt>Discount</dt>
                      <dd className="tabular-nums">−${discount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Estimated tax</dt>
                    <dd className="tabular-nums">${tax.toFixed(2)}</dd>
                  </div>
                  <div className="border-t border-border pt-3 mt-3 flex justify-between font-display text-xl font-semibold">
                    <dt>Total</dt>
                    <dd className="tabular-nums">${total.toFixed(2)}</dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-warm py-3.5 text-sm font-semibold text-primary-foreground shadow-warm hover:opacity-90 transition-opacity"
                >
                  Continue to checkout <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-3xl bg-card shadow-card p-6">
                <label className="text-sm font-medium flex items-center gap-2 mb-3">
                  <Tag className="h-4 w-4 text-primary" /> Promo code
                </label>
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => {
                      setCoupon(e.target.value);
                      setApplied(false);
                    }}
                    placeholder="WELCOME10"
                    className="flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={applied}
                    className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-foreground/90 disabled:opacity-60"
                  >
                    {applied ? "Applied" : "Apply"}
                  </button>
                </div>
                {applied && (
                  <p className="mt-2 text-xs text-success">10% off applied (max $5).</p>
                )}
              </div>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
