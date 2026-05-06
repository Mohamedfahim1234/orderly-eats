import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Menu as MenuIcon, X, Moon, Sun, User, LogOut, Shield, Award, Settings, ListOrdered, Gift } from "lucide-react";
import { useEffect, useState } from "react";
import { cartCount, useCart } from "@/lib/cart-store";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { user, logout } = useAuth();
  const cart = useCart();
  const count = cartCount(cart);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { location } = useRouterState();
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const guestLinks = [
    { to: "/" as const, label: "Home" },
    { to: "/menu" as const, label: "Menu" },
  ];

  const userLinks = [
    { to: "/" as const, label: "Home" },
    { to: "/menu" as const, label: "Menu" },
    { to: "/orders" as const, label: "Orders" },
    ...(user?.coupons?.some(c => c.status === "active")
      ? [{ to: "/coupons" as const, label: "Offers" }]
      : []),
  ];

  const adminLinks = [
    { to: "/admin" as const, label: "Overview" },
    { to: "/admin/menu" as const, label: "Menu" },
    { to: "/admin/orders" as const, label: "Orders" },
    { to: "/admin/customers" as const, label: "Customers" },
  ];

  const currentLinks = user?.role === "admin" ? adminLinks : user?.role === "user" ? userLinks : guestLinks;

  return (
    <header className={cn(
      "sticky top-0 z-50 transition-all duration-300",
      scrolled ? "glass shadow-premium py-2" : "bg-transparent py-4"
    )}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-warm transition-all group-hover:rotate-[-8deg] group-hover:scale-110">
            <span className="text-xl">🍴</span>
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-glow">Forkful</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-card/40 backdrop-blur-md p-1 rounded-full border border-border/40 shadow-soft">
          {currentLinks.map((l) => {
            const active = l.to === "/admin"
              ? location.pathname === "/admin" || location.pathname === "/admin/"
              : l.to === "/"
                ? location.pathname === "/"
                : location.pathname === l.to || location.pathname.startsWith(`${l.to}/`);

            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "relative px-5 py-2 text-sm font-bold rounded-full transition-all duration-300",
                  active
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <span className="absolute inset-0 rounded-full bg-gradient-warm shadow-warm -z-0 animate-scale-in" />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-2xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all active:scale-90"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user?.role !== "admin" && (
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-2.5 text-sm font-bold text-background hover:bg-foreground/90 transition-all active:scale-95 shadow-soft overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-warm opacity-0 hover:opacity-10 transition-opacity" />
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="grid h-5 min-w-5 px-1 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground animate-scale-in shadow-lg">
                  {count}
                </span>
              )}
            </Link>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-foreground hover:bg-secondary/80 transition-all active:scale-90 shadow-soft border border-border/40 overflow-hidden ring-1 ring-primary/10">
                {user ? (
                  <div className="h-full w-full bg-gradient-warm flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {user.name[0]}
                  </div>
                ) : (
                  <User size={22} />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 rounded-[2rem] p-3 shadow-premium border-none bg-card/95 backdrop-blur-xl animate-scale-in ring-1 ring-primary/5">
              {user ? (
                <>
                  <div className="px-4 py-5 flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-warm flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-warm">
                      {user.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-bold truncate leading-none mb-1 text-glow">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate font-medium">{user.email}</p>
                    </div>
                  </div>
                  {user.role === "user" && (
                    <div className="px-3 pb-4">
                      <div className="bg-primary/5 rounded-2xl p-3 flex items-center justify-between ring-1 ring-primary/10">
                        <div className="flex items-center gap-2">
                          <Award size={16} className="text-primary animate-pulse" />
                          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">{user.loyaltyTier}</span>
                        </div>
                        <span className="text-[11px] font-bold text-muted-foreground">{user.totalOrders} Orders</span>
                      </div>
                    </div>
                  )}
                  <DropdownMenuSeparator className="bg-border/40 mx-2" />
                  <div className="p-1 space-y-1">
                    {user.role === "admin" ? (
                      <>
                        <DropdownMenuItem onClick={() => navigate({ to: "/admin" })} className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold focus:bg-secondary transition-all">
                          <Shield size={18} className="text-primary" />
                          Admin Dashboard
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate({ to: "/admin/settings" })} className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold focus:bg-secondary transition-all">
                          <Settings size={18} className="text-muted-foreground" />
                          Dashboard Settings
                        </DropdownMenuItem>
                      </>
                    ) : (
                      <>
                        <DropdownMenuItem onClick={() => navigate({ to: "/profile" })} className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold focus:bg-secondary transition-all">
                          <Settings size={18} className="text-muted-foreground" />
                          My Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate({ to: "/orders" })} className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold focus:bg-secondary transition-all">
                          <ListOrdered size={18} className="text-muted-foreground" />
                          My Orders
                        </DropdownMenuItem>
                        {(user?.coupons?.length ?? 0) > 0 && (
                          <DropdownMenuItem onClick={() => navigate({ to: "/coupons" })} className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold focus:bg-secondary transition-all">
                            <Gift size={18} className="text-primary" />
                            My Coupons
                          </DropdownMenuItem>
                        )}
                      </>
                    )}
                  </div>
                  <DropdownMenuSeparator className="bg-border/40 mx-2" />
                  <div className="p-1">
                    <DropdownMenuItem
                      onClick={() => {
                        logout();
                        navigate({ to: "/" });
                      }}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-destructive focus:bg-destructive/10 focus:text-destructive transition-all"
                    >
                      <LogOut size={18} />
                      Logout
                    </DropdownMenuItem>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4">
                    <h3 className="font-display text-xl font-bold mb-1 text-glow">Welcome!</h3>
                    <p className="text-xs text-muted-foreground mb-6 font-medium">Join Forkful for rewards and faster checkout.</p>
                    <Button onClick={() => navigate({ to: "/auth" })} className="w-full rounded-2xl shadow-warm font-bold h-12 text-base">
                      Login / Register
                    </Button>
                    <div className="mt-4 pt-4 border-t border-border/40 text-center">
                      <Link to="/admin-login" className="text-[10px] uppercase font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest">
                        Admin Access
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="md:hidden grid h-10 w-10 place-items-center rounded-2xl text-muted-foreground hover:bg-secondary active:scale-90"
          >
            {open ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-border/40 animate-fade-in mx-4 my-2 rounded-[2rem] overflow-hidden shadow-premium">
          <nav className="flex flex-col p-4 gap-2">
            {currentLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-5 py-4 rounded-2xl text-base font-bold text-foreground hover:bg-secondary transition-all"
              >
                {l.label}
              </Link>
            ))}
            {!user && (
              <Link
                to="/auth"
                className="px-5 py-4 rounded-2xl text-base font-bold text-primary bg-primary/5 ring-1 ring-primary/20 mt-2"
              >
                Login / Register
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
