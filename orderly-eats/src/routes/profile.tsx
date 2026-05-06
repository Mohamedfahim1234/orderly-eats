import React from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Phone, MapPin, Shield, Camera } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate({ to: "/auth" });
    }
  }, [user, isLoading]);

  if (isLoading || !user) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-10 text-center sm:text-left flex flex-col sm:flex-row items-center gap-6">
          <div className="relative group">
            <div className="h-28 w-28 rounded-[2rem] bg-gradient-warm flex items-center justify-center text-primary-foreground text-4xl font-bold shadow-warm">
              {user.name[0]}
            </div>
            <button className="absolute -bottom-2 -right-2 h-10 w-10 rounded-2xl bg-card border border-border shadow-soft flex items-center justify-center text-muted-foreground hover:text-foreground transition-all">
              <Camera size={18} />
            </button>
          </div>
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight">{user.name}</h1>
            <p className="text-muted-foreground text-lg">{user.email}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                {user.loyaltyTier} Tier
              </span>
              <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-bold">
                Member since April 2024
              </span>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="rounded-[2rem] shadow-soft border-none bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-display">Personal Information</CardTitle>
                <CardDescription>Update your contact details and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="name" defaultValue={user.name} className="pl-10 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="email" defaultValue={user.email} className="pl-10 rounded-xl" />
                    </div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="phone" defaultValue={user.phone} className="pl-10 rounded-xl" />
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button className="rounded-xl px-8 shadow-warm">Save Changes</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] shadow-soft border-none bg-card">
              <CardHeader>
                <CardTitle className="text-xl font-display">Saved Addresses</CardTitle>
                <CardDescription>Manage your delivery and pickup locations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-border group hover:bg-secondary/30 transition-colors">
                  <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-card">
                    <MapPin size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Home</p>
                    <p className="text-xs text-muted-foreground">123 Culinary Ave, Foodie City, FC 12345</p>
                  </div>
                  <Button variant="ghost" size="sm" className="rounded-xl">Edit</Button>
                </div>
                <Button variant="outline" className="w-full rounded-2xl border-dashed py-6 text-muted-foreground">
                  + Add New Address
                </Button>
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-6">
            <Card className="rounded-[2rem] shadow-soft border-none bg-secondary/50">
              <CardHeader>
                <CardTitle className="text-lg font-display flex items-center gap-2">
                  <Shield size={18} /> Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start rounded-xl text-sm font-medium">Change Password</Button>
                <Button variant="ghost" className="w-full justify-start rounded-xl text-sm font-medium">Two-Factor Auth</Button>
                <Button variant="ghost" className="w-full justify-start rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10">Delete Account</Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
