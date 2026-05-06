import { Check, ChefHat, Package, ShoppingBag } from "lucide-react";
import type { OrderStatus } from "@/lib/data";

const steps: { id: OrderStatus; label: string; icon: typeof Check }[] = [
  { id: "received", label: "Received", icon: ShoppingBag },
  { id: "preparing", label: "Preparing", icon: ChefHat },
  { id: "ready", label: "Ready", icon: Package },
  { id: "completed", label: "Completed", icon: Check },
];

export function OrderTracker({ status }: { status: OrderStatus }) {
  const currentIndex = steps.findIndex((s) => s.id === status);

  return (
    <div className="relative">
      <div className="absolute left-5 top-5 bottom-5 w-px bg-border md:hidden" />
      <div className="hidden md:block absolute left-0 right-0 top-5 h-px bg-border" />
      <div
        className="hidden md:block absolute left-0 top-5 h-[2px] bg-gradient-warm transition-all duration-700"
        style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
      />

      <ol className="relative grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => {
          const done = i <= currentIndex;
          const active = i === currentIndex;
          const Icon = s.icon;
          return (
            <li key={s.id} className="flex items-center gap-3 md:flex-col md:items-center md:gap-2">
              <span
                className={`relative grid h-10 w-10 place-items-center rounded-full border-2 transition-all ${
                  done
                    ? "border-primary bg-gradient-warm text-primary-foreground"
                    : "border-border bg-card text-muted-foreground"
                } ${active ? "animate-pulse-glow" : ""}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="md:text-center">
                <div className={`text-sm font-semibold ${done ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.label}
                </div>
                {active && (
                  <div className="text-xs text-primary mt-0.5 animate-fade-in">In progress</div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
