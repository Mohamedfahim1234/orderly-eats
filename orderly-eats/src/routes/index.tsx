import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FoodCard } from "@/components/FoodCard";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { CategoryTabs } from "@/components/CategoryTabs";
import { QuickPreview } from "@/components/QuickPreview";
import {
  CategoryCardSkeleton,
  FoodCardSkeleton,
  ReviewSkeleton,
} from "@/components/Skeletons";
import { categories, reviews, type Dish } from "@/lib/data";
import { menuApi } from "@/lib/api";
import { ArrowRight, Clock, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forkful — Premium food preorder & pickup" },
      {
        name: "description",
        content:
          "Skip the line. Preorder dishes from chef-driven kitchens, pick a pickup slot, and arrive when it's hot and ready.",
      },
      { property: "og:title", content: "Forkful — Premium food preorder & pickup" },
      {
        property: "og:description",
        content: "Preorder from chef-driven kitchens. Hot and ready when you walk in.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [preview, setPreview] = useState<Dish | null>(null);
  const [cat, setCat] = useState("all");
  const [loading, setLoading] = useState(true);
  const [dishes, setDishes] = useState<Dish[]>([]);

  useEffect(() => {
    setLoading(true);
    menuApi.list().then((data) => {
      setDishes(data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  const featured = useMemo(() => dishes.filter((d) => d.bestseller), [dishes]);
  const popular = useMemo(() => {
    const list = cat === "all" ? dishes : dishes.filter((d) => d.category === cat);
    return [...list].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }, [cat, dishes]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        {/* Featured carousel */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-primary mb-2">Chef's selection</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
                Featured tonight
              </h2>
            </div>
            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Full menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex gap-5 overflow-hidden">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="min-w-[280px] sm:min-w-[340px] lg:min-w-[380px] flex-1">
                  <FoodCardSkeleton />
                </div>
              ))}
            </div>
          ) : (
            <FeaturedCarousel dishes={featured} onPreview={setPreview} />
          )}
        </section>

        {/* Popular categories with animated pills */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Popular categories
            </h2>
          </div>

          <div className="mb-8">
            <CategoryTabs active={cat} onChange={setCat} />
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <CategoryCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {categories.slice(1).map((c, i) => {
                const count = dishes.filter((d) => d.category === c.id).length;
                const isActive = c.id === cat;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCat(c.id)}
                    className={`group relative overflow-hidden rounded-3xl p-6 text-left shadow-card hover:shadow-warm hover:-translate-y-1 transition-all duration-300 animate-fade-up ${
                      isActive
                        ? "bg-gradient-warm text-primary-foreground"
                        : "bg-card text-foreground"
                    }`}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="text-4xl mb-3 transition-transform group-hover:scale-110 group-hover:-rotate-6 inline-block">
                      {c.emoji}
                    </div>
                    <p className="font-display text-lg font-semibold">{c.name}</p>
                    <p
                      className={`text-xs mt-1 ${
                        isActive ? "text-primary-foreground/75" : "text-muted-foreground"
                      }`}
                    >
                      {count} {count === 1 ? "dish" : "dishes"}
                    </p>
                    {!isActive && (
                      <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Best sellers (responds to selected category) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-primary mb-2">Top rated</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
                {cat === "all"
                  ? "Best sellers"
                  : `Best of ${categories.find((c) => c.id === cat)?.name}`}
              </h2>
            </div>
            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary"
            >
              See all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <FoodCardSkeleton key={i} />
              ))}
            </div>
          ) : popular.length === 0 ? (
            <div className="rounded-3xl bg-card shadow-card p-10 text-center">
              <p className="text-muted-foreground">Nothing in this category yet.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {popular.map((d, i) => (
                <div
                  key={d.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <FoodCard dish={d} onPreview={setPreview} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Why choose us */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="rounded-[2.5rem] bg-gradient-dark-warm p-10 lg:p-16 text-primary-foreground relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />

            <div className="relative max-w-2xl">
              <p className="text-sm font-medium text-primary-glow mb-3">Why Forkful</p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-balance">
                Better than waiting at the counter.
              </h2>
            </div>

            <div className="relative mt-12 grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Clock,
                  title: "Pick your slot",
                  desc: "Choose a precise pickup time. We start cooking when it makes sense.",
                },
                {
                  icon: Utensils,
                  title: "Always fresh",
                  desc: "No reheating, no cold takeout. Cooked to land in your hand hot.",
                },
                {
                  icon: ShieldCheck,
                  title: "No surprise fees",
                  desc: "Pay what's on the menu. Pickup is always free.",
                },
              ].map((f, i) => (
                <div
                  key={f.title}
                  className="rounded-2xl bg-foreground/10 backdrop-blur p-6 ring-1 ring-primary-foreground/10 animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-warm shadow-warm">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-3">
            <Sparkles className="h-4 w-4" /> Loved by regulars
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-10 text-balance">
            "I haven't waited in a line<br />in three months."
          </h2>
          {loading ? (
            <div className="grid md:grid-cols-3 gap-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <ReviewSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-5">
              {reviews.map((r, i) => (
                <figure
                  key={r.name}
                  className="rounded-3xl bg-card p-6 shadow-card hover:shadow-warm transition-shadow animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="text-warning mb-3">{"★".repeat(r.rating)}</div>
                  <blockquote className="text-foreground/90 text-pretty leading-relaxed">
                    "{r.quote}"
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-warm text-primary-foreground font-semibold">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <QuickPreview dish={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
