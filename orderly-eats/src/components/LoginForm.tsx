import React, { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useNavigate, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login("user", email, password);
      toast.success("Welcome back!", {
        description: "You have successfully logged in.",
      });
      navigate({ to: "/" });
    } catch (error) {
      toast.error("Login failed", {
        description: "Please check your credentials and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between ml-1">
          <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Password</Label>
          <Link 
            to="/forgot-password" 
            className="text-[10px] text-primary hover:underline font-bold uppercase tracking-widest transition-colors"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 pr-12 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-3 ml-1">
        <Checkbox id="remember" className="rounded-lg border-border/60 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
        <Label htmlFor="remember" className="text-sm font-bold text-muted-foreground cursor-pointer select-none">
          Keep me signed in
        </Label>
      </div>

      <Button 
        type="submit" 
        className="group relative w-full rounded-2xl h-14 text-lg font-bold shadow-warm overflow-hidden transition-all hover:-translate-y-1" 
        disabled={loading}
      >
        <div className="absolute inset-0 bg-gradient-warm opacity-100 transition-opacity" />
        <span className="relative z-10 flex items-center justify-center">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Sign In"}
        </span>
      </Button>
    </form>
  );
}
