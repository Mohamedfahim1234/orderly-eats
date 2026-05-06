import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckoutStepper } from "@/components/CheckoutStepper";
import { PickupSlotSelector } from "@/components/PickupSlotSelector";
import { cartActions, useCart } from "@/lib/cart-store";
import { ordersApi, menuApi } from "@/lib/api";
import { Dish } from "@/lib/data";
import { useAuth, Coupon } from "@/lib/auth";
import { CreditCard, Wallet, Apple, Check, Tag, Gift, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Forkful" },
      { name: "description", content: "Confirm pickup details and place your preorder." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { user, refreshUser } = useAuth();
  const cart = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "admin") {
      navigate({ to: "/admin" });
    }
  }, [user]);

  const [step, setStep] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [slot, setSlot] = useState("12:30");
  const [pay, setPay] = useState<"cash" | "online">("cash");
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [done, setDone] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    notes: "",
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        phone: user.phone || prev.phone,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const [menu, setMenu] = useState<Dish[]>([]);

  useEffect(() => {
    menuApi.list().then(setMenu).catch(console.error);
  }, []);

  const items = useMemo(() => cart.items.map((i) => ({
    ...i,
    dish: menu.find((d) => d.id === i.dishId),
  })).filter(i => i.dish), [cart.items, menu]);

  const subtotal = useMemo(() => items.reduce((s, i) => s + (i.dish?.price || 0) * i.qty, 0), [items]);
  
  const discount = useMemo(() => {
    if (!selectedCoupon) return 0;
    if (selectedCoupon.discountType === "percentage") {
      return (subtotal * selectedCoupon.discountValue) / 100;
    }
    return Math.min(selectedCoupon.discountValue, subtotal);
  }, [selectedCoupon, subtotal]);

  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + tax;

  async function placeOrder() {
    setDone(true);
    try {
      await ordersApi.create({
        items: cart.items,
        pickupAt: new Date(`${date}T${slot}:00`).toISOString(),
        paymentMethod: pay,
        couponCode: selectedCoupon?.code,
      });
      await refreshUser();
      if (selectedCoupon) {
        toast.success(`Order placed with ${selectedCoupon.code}!`);
      }
    } catch (error) {
      setDone(false);
      toast.error("Could not place order", {
        description: "Please check your connection and try again.",
      });
      return;
    }

    setTimeout(() => {
      cartActions.clear();
      navigate({ to: "/orders" });
    }, 1600);
  }

  if (items.length === 0 && !done) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 grid place-items-center px-4 py-20">
          <div className="text-center max-w-md">
            <h1 className="font-display text-3xl font-semibold">Your cart is empty</h1>
            <p className="mt-2 text-muted-foreground">Add some dishes before checking out.</p>
            <Link
              to="/menu"
              className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
            >
              Browse menu
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 grid place-items-center px-4 py-20">
          <div className="text-center max-w-md animate-scale-in">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-warm text-primary-foreground shadow-warm animate-pulse-glow">
              <Check className="h-10 w-10" />
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold">Order placed!</h1>
            <p className="mt-2 text-muted-foreground">Taking you to your orders…</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-8">
          Checkout
        </h1>

        <div className="mb-10">
          <CheckoutStepper step={step} />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 0 && (
              <section className="rounded-3xl bg-card shadow-card p-6 sm:p-8 animate-fade-up">
                <h2 className="font-display text-2xl font-semibold">Your details</h2>
                <p className="text-sm text-muted-foreground mt-1">We text you when it's ready.</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <Field 
                    label="Full name" 
                    placeholder="Alex Morgan" 
                    value={formData.name}
                    onChange={(v) => setFormData({ ...formData, name: v })}
                  />
                  <Field 
                    label="Phone" 
                    placeholder="(555) 010-2024" 
                    type="tel" 
                    value={formData.phone}
                    onChange={(v) => setFormData({ ...formData, phone: v })}
                  />
                  <div className="sm:col-span-2">
                    <Field 
                      label="Email" 
                      placeholder="alex@example.com" 
                      type="email" 
                      value={formData.email}
                      onChange={(v) => setFormData({ ...formData, email: v })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Field 
                      label="Notes (optional)" 
                      placeholder="Allergies, requests…" 
                      textarea 
                      value={formData.notes}
                      onChange={(v) => setFormData({ ...formData, notes: v })}
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (!formData.name.trim() || !formData.phone.trim()) {
                      toast.error("Please fill in your name and phone number");
                      return;
                    }
                    setStep(1);
                  }}
                  className="mt-6 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-foreground/90"
                >
                  Continue
                </button>
              </section>
            )}

            {step === 1 && (
              <section className="rounded-3xl bg-card shadow-card p-6 sm:p-8 animate-fade-up">
                <h2 className="font-display text-2xl font-semibold">Pickup time</h2>
                <p className="text-sm text-muted-foreground mt-1 mb-6">
                  We'll start cooking so it's ready exactly when you arrive.
                </p>
                <PickupSlotSelector date={date} slot={slot} onDate={setDate} onSlot={setSlot} />
                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setStep(0)}
                    className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-foreground/90"
                  >
                    Continue
                  </button>
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="rounded-3xl bg-card shadow-card p-6 sm:p-8 animate-fade-up">
                <h2 className="font-display text-2xl font-semibold">Payment</h2>
                <p className="text-sm text-muted-foreground mt-1 mb-6">
                  Select how you'd like to pay for your preorder.
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <PayOption icon={Wallet} label="Cash on Pickup" value="cash" current={pay} onClick={setPay} />
                  <div className="relative group">
                    <div className="absolute -top-2 -right-2 z-10 bg-primary text-[10px] font-bold text-primary-foreground px-2 py-0.5 rounded-full shadow-warm group-hover:scale-110 transition-transform">
                      Soon
                    </div>
                    <div className="opacity-40 grayscale pointer-events-none">
                      <PayOption icon={CreditCard} label="Online Payment" value="online" current={pay} onClick={() => {}} />
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-foreground/90"
                  >
                    Review order
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="rounded-3xl bg-card shadow-card p-6 sm:p-8 animate-fade-up space-y-5">
                <h2 className="font-display text-2xl font-semibold">Confirm</h2>
                <Row label="Pickup" value={`${date} at ${slot}`} />
                <Row label="Payment" value={pay === "cash" ? "Cash on Pickup" : "Online Payment"} />
                <div>
                  <p className="text-sm font-medium mb-2">Items</p>
                  <ul className="rounded-2xl border border-border divide-y divide-border">
                    {items.map((i) => (
                      <li key={i.dishId} className="flex justify-between p-4 text-sm">
                        <span>{i.qty}× {i.dish?.name}</span>
                        <span className="tabular-nums font-semibold">${((i.dish?.price || 0) * i.qty).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep(2)}
                    className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={placeOrder}
                    className="flex-1 rounded-full bg-gradient-warm px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm hover:opacity-90"
                  >
                    Place order · ${total.toFixed(2)}
                  </button>
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 h-fit space-y-6">
            <Card className="border-none shadow-premium rounded-[2.5rem] bg-card p-6 overflow-hidden">
              <h3 className="font-display text-lg font-bold flex items-center gap-2 mb-4">
                <Tag size={18} className="text-primary" /> Offers
              </h3>
              
              {selectedCoupon ? (
                <div className="bg-primary/5 rounded-2xl p-4 ring-1 ring-primary/20 flex items-center justify-between animate-scale-in">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Applied Coupon</p>
                    <p className="text-sm font-bold mt-0.5">{selectedCoupon.code}</p>
                    <p className="text-xs text-muted-foreground">-{selectedCoupon.discountType === 'percentage' ? `${selectedCoupon.discountValue}%` : `$${selectedCoupon.discountValue}`} discount</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => setSelectedCoupon(null)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {user?.coupons?.filter(c => c.status === "active").map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        if (c.minOrder && subtotal < c.minOrder) {
                          toast.error(`Minimum order of $${c.minOrder} required`);
                          return;
                        }
                        setSelectedCoupon(c);
                        toast.success(`Coupon ${c.code} applied!`);
                      }}
                      className="w-full text-left p-3 rounded-2xl border border-border/40 hover:border-primary/40 transition-all group flex items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-bold">{c.code}</p>
                        <p className="text-[10px] text-muted-foreground">{c.discountType === 'percentage' ? `${c.discountValue}%` : `$${c.discountValue}`} off</p>
                      </div>
                      <div className="text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">Apply</div>
                    </button>
                  ))}
                  {(!user || (user?.coupons?.filter(c => c.status === "active")?.length ?? 0) === 0) && (
                    <p className="text-xs text-muted-foreground text-center py-2">No coupons available</p>
                  )}
                </div>
              )}
            </Card>

            <Card className="border-none shadow-premium rounded-[2.5rem] bg-card p-6">
              <h3 className="font-display text-lg font-bold mb-4">Order Summary</h3>
              <ul className="space-y-3 text-sm">
                {items.map((i) => (
                  <li key={i.dishId} className="flex justify-between gap-2">
                    <span className="text-muted-foreground truncate">{i.qty}× {i.dish?.name}</span>
                    <span className="tabular-nums font-medium">${((i.dish?.price || 0) * i.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-border/40 space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground font-medium">
                  <span>Subtotal</span><span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-primary font-bold animate-fade-in">
                    <span className="flex items-center gap-1.5"><Tag size={14} /> Discount</span>
                    <span className="tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground font-medium">
                  <span>Tax (8%)</span><span className="tabular-nums">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-display text-2xl font-bold pt-3 border-t border-border/40 text-glow">
                  <span>Total</span><span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Field({
  label, placeholder, type = "text", textarea, value, onChange,
}: { 
  label: string; 
  placeholder?: string; 
  type?: string; 
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="mt-1.5 w-full rounded-2xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="mt-1.5 w-full rounded-full border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      )}
    </label>
  );
}

function PayOption({
  icon: Icon, label, value, current, onClick,
}: {
  icon: typeof CreditCard;
  label: string;
  value: "cash" | "online";
  current: string;
  onClick: (v: "cash" | "online") => void;
}) {
  const active = current === value;
  return (
    <button
      onClick={() => onClick(value)}
      className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all w-full ${
        active ? "border-primary bg-gradient-warm text-primary-foreground shadow-warm" : "border-border bg-card hover:border-primary/40"
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

