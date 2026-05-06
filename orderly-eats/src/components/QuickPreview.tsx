import { X } from "lucide-react";
import { useEffect } from "react";
import type { Dish } from "@/lib/data";
import { QuantitySelector } from "./QuantitySelector";
import { useState } from "react";
import { cartActions } from "@/lib/cart-store";

export function QuickPreview({
  dish,
  onClose,
}: {
  dish: Dish | null;
  onClose: () => void;
}) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    if (dish) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [dish]);

  if (!dish) return null;

  function add() {
    if (!dish) return;
    cartActions.add(dish.id, qty);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-card shadow-float animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-card/80 backdrop-blur text-foreground hover:bg-card transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="grid md:grid-cols-2">
          <div className="aspect-square md:aspect-auto bg-muted">
            <img src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex items-center gap-2 text-xs">
              <span className={`rounded-full px-2 py-0.5 font-medium ${
                dish.veg ? "bg-success/15 text-success" : "bg-spice/15 text-spice"
              }`}>
                {dish.veg ? "Vegetarian" : "Non-veg"}
              </span>
              <span className="text-muted-foreground">★ {dish.rating} · {dish.prepTime} min</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-balance">
              {dish.name}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground text-pretty">{dish.description}</p>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-display text-3xl font-semibold">${dish.price}</span>
              <QuantitySelector value={qty} onChange={setQty} />
            </div>

            <button
              onClick={add}
              className="mt-6 w-full rounded-full bg-gradient-warm py-3.5 text-sm font-semibold text-primary-foreground shadow-warm hover:opacity-90 transition-opacity"
            >
              Add {qty} to cart · ${(dish.price * qty).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
