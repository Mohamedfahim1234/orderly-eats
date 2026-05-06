import type { LucideIcon } from "lucide-react";
import { TrendingUp } from "lucide-react";

export function DashboardStats({
  label,
  value,
  delta,
  icon: Icon,
  accent = "default",
}: {
  label: string;
  value: string;
  delta?: string;
  icon: LucideIcon;
  accent?: "default" | "warm" | "success";
}) {
  const accentBg =
    accent === "warm"
      ? "bg-gradient-warm text-primary-foreground"
      : accent === "success"
        ? "bg-success text-success-foreground"
        : "bg-foreground text-background";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-card p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold tabular-nums">{value}</p>
          {delta && (
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-success">
              <TrendingUp className="h-3 w-3" /> {delta}
            </p>
          )}
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-2xl ${accentBg}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl pointer-events-none" />
    </div>
  );
}
