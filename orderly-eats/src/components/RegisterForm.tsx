import React, { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    
    setLoading(true);
    try {
      await register(formData);
      toast.success("Account created!", {
        description: "Welcome to Forkful. Start ordering your favorites.",
      });
      navigate({ to: "/" });
    } catch (error) {
      toast.error("Registration failed", {
        description: "Please check the details and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2.5">
        <Label htmlFor="fullName" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
        <Input
          id="fullName"
          placeholder="Alex Morgan"
          required
          value={formData.fullName}
          onChange={handleChange}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          required
          value={formData.email}
          onChange={handleChange}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="(555) 000-0000"
          required
          value={formData.phone}
          onChange={handleChange}
          className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            required
            value={formData.password}
            onChange={handleChange}
            className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
          />
        </div>
        <div className="space-y-2.5">
          <Label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Confirm</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="h-12 rounded-2xl border-border/60 bg-card/50 px-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      <Button 
        type="submit" 
        className="group relative w-full rounded-2xl h-14 text-lg font-bold shadow-warm overflow-hidden transition-all hover:-translate-y-1 mt-4" 
        disabled={loading}
      >
        <div className="absolute inset-0 bg-gradient-warm opacity-100 transition-opacity" />
        <span className="relative z-10 flex items-center justify-center">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Create Account"}
        </span>
      </Button>
    </form>
  );
}
