import { Star, Leaf, Drumstick, ShoppingBag, CheckCircle2, Sparkles, Plus } from "lucide-react";
import type { Dish } from "@/lib/data";
import { cartActions } from "@/lib/cart-store";
import { useState } from "react";

export function FoodCard({ dish, onPreview }: { dish: Dish; onPreview?: (d: Dish) => void }) {
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation();
    cartActions.add(dish.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  }

  return (
    <article
      onClick={() => onPreview?.(dish)}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-card shadow-card hover:shadow-premium transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-border/40"
    >
      <div className="relative aspect-[1/1] overflow-hidden bg-muted">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white scale-50 group-hover:scale-100 transition-transform duration-500">
            <Plus size={24} />
          </div>
        </div>

        {dish.bestseller && (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-foreground/90 backdrop-blur-md px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-background shadow-lg">
            <Sparkles className="h-3 w-3 text-primary-glow" />
            Bestseller
          </span>
        )}
        
        <span
          className={`absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full backdrop-blur-md ${
            dish.veg ? "bg-success/80 text-white" : "bg-spice/80 text-white"
          } shadow-lg`}
        >
          {dish.veg ? <Leaf className="h-4 w-4" /> : <Drumstick className="h-4 w-4" />}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-bold leading-tight tracking-tight group-hover:text-primary transition-colors">
            {dish.name}
          </h3>
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-secondary/80 text-xs font-bold">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {dish.rating}
          </div>
        </div>
        
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed font-medium">
          {dish.description}
        </p>

        <div className="mt-auto pt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Price</span>
            <span className="font-display text-2xl font-bold tracking-tight text-glow">${dish.price}</span>
          </div>
          
          <button
            onClick={handleAdd}
            className={`group/btn relative h-11 px-6 rounded-2xl text-sm font-bold transition-all duration-300 overflow-hidden ${
              added
                ? "bg-success text-white shadow-lg shadow-success/20"
                : "bg-secondary text-foreground hover:bg-foreground hover:text-background shadow-soft"
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              {added ? (
                <>
                  <CheckCircle2 size={16} className="animate-scale-in" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  Add
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
