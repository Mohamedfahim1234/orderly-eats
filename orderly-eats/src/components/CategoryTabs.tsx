import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CategoryTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
      {categories.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            onClick={() => onChange(c.id)}
            className={cn(
              "relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
              isActive
                ? "text-primary-foreground shadow-warm"
                : "bg-secondary text-foreground hover:bg-accent",
            )}
          >
            {isActive && (
              <span className="absolute inset-0 rounded-full bg-gradient-warm" />
            )}
            <span className="relative z-10">{c.emoji}</span>
            <span className="relative z-10">{c.name}</span>
          </button>
        );
      })}
    </div>
  );
}
