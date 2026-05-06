import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Dish } from "@/lib/data";
import { FoodCard } from "./FoodCard";
import { cn } from "@/lib/utils";

export function FeaturedCarousel({
  dishes,
  onPreview,
}: {
  dishes: Dish[];
  onPreview?: (d: Dish) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollBy(dir: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.9;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!el) return;
        const card = el.querySelector<HTMLElement>("[data-slide]");
        if (!card) return;
        const idx = Math.round(el.scrollLeft / (card.offsetWidth + 20));
        setActive(Math.min(Math.max(idx, 0), dishes.length - 1));
      });
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [dishes.length]);

  function jumpTo(i: number) {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    if (!card) return;
    el.scrollTo({ left: i * (card.offsetWidth + 20), behavior: "smooth" });
  }

  return (
    <div className="relative group/carousel">
      <div
        ref={ref}
        className="flex gap-6 overflow-x-auto pb-10 -mx-4 px-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {dishes.map((d, i) => (
          <div
            key={d.id}
            data-slide
            className={cn(
              "min-w-[300px] sm:min-w-[360px] lg:min-w-[420px] snap-center transition-all duration-700",
              i === active ? "scale-100 opacity-100" : "scale-90 opacity-40 blur-[2px]"
            )}
          >
            <FoodCard dish={d} onPreview={onPreview} />
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-2">
          {dishes.map((_, i) => (
            <button
              key={i}
              onClick={() => jumpTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === active ? "w-10 bg-gradient-warm shadow-warm" : "w-2 bg-border hover:bg-muted-foreground/40"
              )}
            />
          ))}
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => scrollBy(-1)}
            className="group grid h-12 w-12 place-items-center rounded-2xl border border-border bg-card shadow-soft hover:bg-secondary transition-all active:scale-90"
          >
            <ChevronLeft size={20} className="transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            onClick={() => scrollBy(1)}
            className="group grid h-12 w-12 place-items-center rounded-2xl bg-foreground text-background shadow-warm hover:bg-gradient-warm hover:text-primary-foreground transition-all active:scale-90"
          >
            <ChevronRight size={20} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
