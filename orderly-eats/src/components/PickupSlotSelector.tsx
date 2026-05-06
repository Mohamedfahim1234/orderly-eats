import { Calendar, Clock } from "lucide-react";
import { useMemo } from "react";

const slots = ["11:30", "12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30"];

export function PickupSlotSelector({
  date,
  slot,
  onDate,
  onSlot,
}: {
  date: string;
  slot: string;
  onDate: (d: string) => void;
  onSlot: (s: string) => void;
}) {
  const dates = useMemo(() => {
    const out: { value: string; label: string; sub: string }[] = [];
    for (let i = 0; i < 5; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      out.push({
        value: d.toISOString().slice(0, 10),
        label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString(undefined, { weekday: "short" }),
        sub: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      });
    }
    return out;
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 ml-1">
          <Calendar className="h-4 w-4 text-primary" /> Pickup date
        </div>
        <div className="grid grid-cols-5 gap-3">
          {dates.map((d) => {
            const active = d.value === date;
            return (
              <button
                key={d.value}
                onClick={() => onDate(d.value)}
                className={`group relative flex flex-col items-center rounded-2xl border transition-all duration-300 px-1 py-4 text-center ${
                  active
                    ? "border-primary bg-gradient-warm text-primary-foreground shadow-warm scale-105 z-10"
                    : "border-border/40 bg-card/50 hover:bg-card hover:border-primary/40 hover:-translate-y-1"
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${active ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {d.label}
                </span>
                <span className="font-display text-lg font-bold leading-tight tracking-tight">
                  {d.sub.split(" ")[0]}
                </span>
                <span className={`text-[10px] font-bold ${active ? "text-primary-foreground/60" : "text-muted-foreground/60"}`}>
                  {d.sub.split(" ")[1]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 ml-1">
          <Clock className="h-4 w-4 text-primary" /> Pickup time
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {slots.map((s) => {
            const active = s === slot;
            return (
              <button
                key={s}
                onClick={() => onSlot(s)}
                className={`rounded-xl py-3 text-sm font-bold transition-all duration-300 ${
                  active
                    ? "bg-gradient-warm text-primary-foreground shadow-warm scale-105 z-10"
                    : "bg-secondary/40 text-foreground hover:bg-secondary hover:shadow-soft"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
