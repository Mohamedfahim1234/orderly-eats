import React from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { Gift, Calendar, Tag, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/coupons")({
  component: CouponsPage,
});

function CouponsPage() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  if (isLoading) return null;
  if (!user) {
    navigate({ to: "/auth" });
    return null;
  }

  const activeCoupons = user?.coupons?.filter(c => c.status === "active") || [];
  const pastCoupons = user?.coupons?.filter(c => c.status !== "active") || [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 dark:bg-slate-950/50">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-12">
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary shadow-soft mb-6">
            <Gift size={14} />
            Exclusive Rewards
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">My Coupons</h1>
          <p className="text-muted-foreground mt-3 text-lg font-medium">Claim your rewards and save on your next order</p>
        </div>

        <div className="space-y-12">
          {/* Active Coupons */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 ml-1 flex items-center gap-2">
              <Clock size={16} className="text-primary" /> Active Offers
            </h2>
            {activeCoupons.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {activeCoupons.map((coupon) => (
                  <CouponCard key={coupon.id} coupon={coupon} />
                ))}
              </div>
            ) : (
              <Card className="border-none shadow-soft rounded-[2.5rem] bg-card/50 backdrop-blur p-12 text-center">
                <div className="mx-auto w-16 h-16 rounded-3xl bg-secondary flex items-center justify-center text-muted-foreground mb-4">
                  <Tag size={32} />
                </div>
                <h3 className="text-xl font-bold">No active coupons</h3>
                <p className="text-muted-foreground mt-2">Check back later or order more to earn rewards!</p>
                <Button asChild className="mt-6 rounded-2xl h-12 px-8">
                  <Link to="/menu">Explore Menu</Link>
                </Button>
              </Card>
            )}
          </section>

          {/* Past Coupons */}
          {pastCoupons.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 ml-1">History</h2>
              <div className="grid sm:grid-cols-2 gap-6 opacity-60 grayscale-[0.5]">
                {pastCoupons.map((coupon) => (
                  <CouponCard key={coupon.id} coupon={coupon} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function CouponCard({ coupon }: { coupon: any }) {
  const isActive = coupon.status === "active";
  
  return (
    <Card className={`relative overflow-hidden rounded-[2.25rem] border-none shadow-premium transition-all duration-500 hover:-translate-y-1 ${isActive ? 'bg-card' : 'bg-secondary/40'}`}>
      <div className={`absolute left-0 top-0 bottom-0 w-3 ${isActive ? 'bg-gradient-warm' : 'bg-muted'}`} />
      
      <CardContent className="p-8 flex items-center gap-6">
        <div className={`hidden sm:grid h-16 w-16 place-items-center rounded-2xl ${isActive ? 'bg-primary/10 text-primary' : 'bg-muted/20 text-muted-foreground'}`}>
          <Tag size={32} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
              coupon.status === 'active' ? 'bg-success/10 text-success' : 
              coupon.status === 'used' ? 'bg-primary/10 text-primary' : 
              'bg-muted text-muted-foreground'
            }`}>
              {coupon.status}
            </span>
            <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
              <Calendar size={12} />
              Exp: {coupon.expiryDate}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold tracking-tight">
            {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `$${coupon.discountValue} OFF`}
          </h3>
          <p className="text-sm text-muted-foreground font-medium mt-1">
            {coupon.minOrder ? `On orders above $${coupon.minOrder}` : 'No minimum spend'}
          </p>
          
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="px-4 py-2 rounded-xl bg-secondary/50 font-mono font-bold text-primary tracking-wider text-sm border border-border/40">
              {coupon.code}
            </div>
            {isActive && (
              <Button asChild variant="outline" className="rounded-xl font-bold text-xs h-10 px-4">
                <Link to="/menu">Use Now</Link>
              </Button>
            )}
          </div>
        </div>
        
        {coupon.status === 'used' && (
          <div className="absolute top-4 right-4 text-primary opacity-20">
            <CheckCircle2 size={48} />
          </div>
        )}
        {coupon.status === 'expired' && (
          <div className="absolute top-4 right-4 text-muted-foreground opacity-20">
            <XCircle size={48} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
