import { Check } from "lucide-react";

export function CheckoutStepper({ step }: { step: number }) {
  const steps = ["Details", "Pickup", "Payment", "Confirm"];
  return (
    <div className="flex items-center justify-between gap-2">
      {steps.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div className="flex flex-col items-center">
              <span
                className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition-all ${
                  done
                    ? "bg-gradient-warm text-primary-foreground shadow-warm"
                    : active
                      ? "bg-foreground text-background"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={`mt-1.5 text-xs font-medium hidden sm:block ${
                  active || done ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px bg-border relative">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-warm transition-all duration-500"
                  style={{ width: done ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
