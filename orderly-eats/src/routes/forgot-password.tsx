import React, { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Loader2, Mail, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    setLoading(false);
    setSent(true);
    toast.success("Check your email", {
      description: "We've sent reset instructions to your inbox.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-mesh">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-[450px] animate-scale-in">
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-foreground text-background shadow-soft transition-all group-hover:rotate-[-8deg]">
                <span className="text-xl">🍴</span>
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">Forkful</span>
            </Link>
            <h1 className="text-4xl font-display font-bold tracking-tight text-glow">Reset Password</h1>
            <p className="text-muted-foreground mt-3 text-sm font-medium">
              We'll send you a secure link to recover your account.
            </p>
          </div>

          <Card className="border-none shadow-premium rounded-[3rem] overflow-hidden bg-card/90 backdrop-blur-2xl ring-1 ring-primary/10">
            <div className="p-8">
              {!sent ? (
                <>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="name@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-12 rounded-2xl border-border/60 bg-card/50 pl-12 pr-4 text-base font-medium transition-all focus:ring-4 focus:ring-primary/10"
                        />
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="group relative w-full rounded-2xl h-14 text-lg font-bold shadow-warm overflow-hidden transition-all hover:-translate-y-1" 
                      disabled={loading}
                    >
                      <div className="absolute inset-0 bg-gradient-warm opacity-100 transition-opacity" />
                      <span className="relative z-10 flex items-center justify-center">
                        {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Send Reset Link"}
                      </span>
                    </Button>
                  </form>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center text-success mb-6 animate-scale-in">
                    <CheckCircle2 size={32} />
                  </div>
                  <h1 className="text-3xl font-display font-bold tracking-tight">Check your email</h1>
                  <p className="text-muted-foreground mt-3 text-sm font-medium leading-relaxed">
                    We've sent a password reset link to <br />
                    <span className="text-foreground font-bold">{email}</span>
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-8 w-full rounded-2xl h-12 font-bold"
                    onClick={() => setSent(false)}
                  >
                    Resend link
                  </Button>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-border/40">
                <Link 
                  to="/auth" 
                  className="flex items-center justify-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors group"
                >
                  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                  Back to login
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
