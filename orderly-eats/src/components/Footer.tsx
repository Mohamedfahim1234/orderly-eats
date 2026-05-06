import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

export function Footer() {
  const { user } = useAuth();

  return (
    <footer className="mt-24 border-t border-border/60 bg-gradient-cream dark:bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-warm text-primary-foreground shadow-warm">
              <span className="text-lg">🍴</span>
            </span>
            <span className="font-display text-xl font-bold tracking-tight">Forkful</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            Order ahead from the best local spots and skip the wait. 
            We make sure your food is ready to grab the second you walk in.
          </p>
          <div className="mt-6 flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 max-w-xs rounded-full border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background hover:bg-foreground/90">
              Subscribe
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-tight mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/menu" className="hover:text-foreground">Full Menu</Link></li>
            <li><Link to="/orders" className="hover:text-foreground">Your Orders</Link></li>
            <li><Link to="/cart" className="hover:text-foreground">Cart</Link></li>
            {user?.role === "admin" && (
              <li><Link to="/admin" className="hover:text-foreground">Admin</Link></li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-tight mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a className="hover:text-foreground" href="#">About</a></li>
            <li><a className="hover:text-foreground" href="#">Press</a></li>
            <li><a className="hover:text-foreground" href="#">Careers</a></li>
            <li><a className="hover:text-foreground" href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()} Forkful. Crafted with care.</p>
          </div>
          <p>Pickup-only · No delivery fees · Always fresh</p>
        </div>
      </div>
    </footer>
  );
}
