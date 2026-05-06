import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-burger.jpg";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-mesh min-h-[85vh] flex items-center">
      <div className="absolute inset-0 -z-10 bg-gradient-cream/50 dark:bg-gradient-dark-warm/50" />
      
      {/* Decorative Floating Shapes */}
      <div className="absolute top-20 right-[10%] -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-[5%] -z-10 h-80 w-80 rounded-full bg-primary-glow/10 blur-3xl animate-float [animation-delay:2s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground shadow-soft mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
            Accepting preorders for tonight
          </div>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter text-balance">
            Order ahead.
            <br />
            <span className="text-primary drop-shadow-sm">Skip the wait.</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty font-medium opacity-90">
            Freshly prepared food from your favorite local kitchens, timed perfectly to your pickup slot. 
            <span className="text-foreground"> No queues, no hassle.</span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/menu"
              className="group relative inline-flex items-center gap-3 rounded-2xl bg-foreground px-8 py-4 text-base font-bold text-background transition-all hover:shadow-premium hover:-translate-y-1 active:scale-95"
            >
              <span>View Full Menu</span>
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/orders"
              className="inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-8 py-4 text-base font-bold hover:bg-secondary transition-all hover:shadow-soft active:scale-95"
            >
              My Orders
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg pt-10 border-t border-border/40">
            {[
              { k: "420+", v: "Orders Today" },
              { k: "4.9★", v: "Store Rating" },
              { k: "15m", v: "Avg. Prep Time" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-bold tracking-tight">{s.k}</dt>
                <dd className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{s.v}</dd>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-scale-in [animation-delay:200ms]">
          <div className="absolute -inset-10 -z-10 bg-gradient-warm opacity-20 blur-[80px] rounded-full animate-pulse" />
          
          <div className="relative aspect-square max-w-[500px] mx-auto">
            <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-premium rotate-3 group transition-transform hover:rotate-0 duration-700">
              <img
                src={heroImg}
                alt="Featured gourmet burger"
                className="h-full w-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating Status Card */}
            <div className="absolute -left-10 top-[15%] glass-heavy rounded-3xl p-5 shadow-premium animate-float ring-1 ring-white/20">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-success text-white shadow-lg shadow-success/20">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-success uppercase tracking-widest">Order Status</p>
                  <p className="text-sm font-bold">Ready for pickup</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">FK-1037 · Today 11:30</p>
                </div>
              </div>
            </div>

            {/* Floating Info Card */}
            <div className="absolute -right-8 bottom-[20%] glass-heavy rounded-3xl p-6 shadow-premium animate-float [animation-delay:1.5s] ring-1 ring-white/20">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Tonight's Special</p>
                <p className="font-display text-2xl font-bold tracking-tight text-glow">Truffle Burger</p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-sm font-bold text-primary">$18</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                  <span className="text-xs font-medium text-muted-foreground">18 min prep</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
