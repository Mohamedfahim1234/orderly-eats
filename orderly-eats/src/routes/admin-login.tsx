import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";

export const Route = createFileRoute("/admin-login")({
  component: AdminLoginPage,
});

function AdminLoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-mesh">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-[450px] animate-scale-in">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm px-4 py-2 text-xs font-bold text-primary shadow-soft mb-6">
              <Shield size={14} />
              <span className="uppercase tracking-widest text-[10px]">Administrative Access</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-glow">Admin Portal</h1>
            <p className="text-muted-foreground mt-3 text-sm font-medium">Secure login for Forkful administrators</p>
          </div>

          <Card className="border-none shadow-premium rounded-[3rem] overflow-hidden bg-card/90 backdrop-blur-2xl ring-1 ring-primary/10">
            <div className="p-8">
              <AdminLoginForm />
            </div>
          </Card>

          <p className="text-center mt-10 text-[10px] uppercase font-bold text-muted-foreground tracking-[0.2em] opacity-60">
            Protected by advanced encryption
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
