import React, { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function AdminLoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login("admin", email, password);
      toast.success("Admin access granted", {
        description: "Welcome back to the dashboard.",
      });
      navigate({ to: "/admin" });
    } catch (error) {
      toast.error("Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex justify-center mb-8">
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-warm opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />
          <div className="relative h-20 w-20 rounded-[2rem] bg-card flex items-center justify-center text-primary shadow-premium ring-1 ring-primary/20">
            <Shield size={40} className="animate-pulse" />
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Admin Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="admin@orderly.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>
      
      <div className="space-y-3">
        <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Secure Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>
      
      <Button 
        type="submit" 
        className="group relative w-full rounded-2xl h-14 text-lg font-bold shadow-warm overflow-hidden transition-all hover:-translate-y-1 mt-4" 
        disabled={loading}
      >
        <div className="absolute inset-0 bg-gradient-warm opacity-100 transition-opacity" />
        <span className="relative z-10 flex items-center justify-center">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Access Dashboard"}
        </span>
      </Button>
    </form>
  );
}
