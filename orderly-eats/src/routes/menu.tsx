import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FoodCard } from "@/components/FoodCard";
import { QuickPreview } from "@/components/QuickPreview";
import { type Dish } from "@/lib/data";
import { menuApi } from "@/lib/api";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Forkful" },
      { name: "description", content: "Browse the full Forkful menu and preorder for pickup." },
      { property: "og:title", content: "Menu — Forkful" },
      { property: "og:description", content: "Pizza, ramen, bowls, breakfast, desserts and more." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [preview, setPreview] = useState<Dish | null>(null);
  const [menu, setMenu] = useState<Dish[]>([]);

  useEffect(() => {
    menuApi.list().then(setMenu).catch(console.error);
  }, []);

  const filtered = useMemo(() => {
    return menu.filter((d) => {
      const matchesCat = cat === "all" || d.category === cat;
      const matchesQ =
        !q ||
        d.name.toLowerCase().includes(q.toLowerCase()) ||
        d.description.toLowerCase().includes(q.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [cat, q, menu]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-mesh">
        <section className="relative overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-20 border-b border-border/40">
          <div className="absolute inset-0 -z-10 bg-gradient-cream/50 dark:bg-gradient-dark-warm/50" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground shadow-soft mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Freshly prepared to order
            </div>
            
            <h1 className="font-display text-6xl sm:text-7xl font-bold tracking-tighter text-balance leading-[0.95]">
              What are you in the <span className="text-primary">mood for?</span>
            </h1>
            
            <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground font-medium leading-relaxed opacity-90">
              Browse our menu and pick a slot. We'll start cooking so it's 
              <span className="text-foreground"> ready exactly when you arrive.</span>
            </p>

            <div className="mt-10 relative max-w-2xl mx-auto sm:mx-0 group">
              <div className="absolute -inset-1 bg-gradient-warm opacity-20 blur-xl group-focus-within:opacity-40 transition-opacity" />
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search dishes, ingredients..."
                  className="w-full rounded-2xl border border-border/60 bg-card/80 backdrop-blur-md pl-14 pr-6 py-4 text-base font-medium shadow-premium focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="sticky top-16 z-30 glass border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <CategoryTabs active={cat} onChange={setCat} />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No dishes match your search.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((d, i) => (
                <div
                  key={d.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <FoodCard dish={d} onPreview={setPreview} />
                </div>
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
