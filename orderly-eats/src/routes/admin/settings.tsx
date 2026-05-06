import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Bell, Shield, Store, Globe, Save } from "lucide-react";

export const Route = createFileRoute("/admin/settings")({
  component: AdminSettings,
});

function AdminSettings() {
  return (
    <div className="space-y-10 animate-fade-up">
      <div>
        <h1 className="font-display text-4xl font-bold tracking-tight">Dashboard Settings</h1>
        <p className="text-muted-foreground mt-1 text-lg">Configure your restaurant profile and notification preferences</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <SettingsTab icon={Store} label="Restaurant Profile" active />
          <SettingsTab icon={Bell} label="Notifications" />
          <SettingsTab icon={Shield} label="Security & Access" />
          <SettingsTab icon={Globe} label="Region & Language" />
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-[2.5rem] border-none shadow-soft p-8">
            <CardHeader className="px-0 pt-0 mb-6">
              <CardTitle className="font-display text-2xl">General Information</CardTitle>
            </CardHeader>
            <CardContent className="px-0 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Restaurant Name</label>
                  <input className="w-full rounded-xl bg-secondary/50 border-none px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" defaultValue="Forkful Kitchen" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Support Email</label>
                  <input className="w-full rounded-xl bg-secondary/50 border-none px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" defaultValue="kitchen@forkful.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Business Address</label>
                <textarea className="w-full rounded-2xl bg-secondary/50 border-none px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary h-24" defaultValue="123 Gastronomy Lane, Culinary District, NY 10001" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-primary/5 ring-1 ring-primary/10">
                <div>
                  <p className="text-xs font-bold">Auto-Accept Orders</p>
                  <p className="text-[10px] text-muted-foreground">Orders are accepted immediately on arrival</p>
                </div>
                <div className="h-6 w-11 rounded-full bg-primary relative cursor-pointer">
                  <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button variant="outline" className="rounded-xl px-8">Discard</Button>
            <Button className="rounded-xl shadow-warm bg-gradient-warm px-8">
              <Save size={18} className="mr-2" /> Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ icon: Icon, label, active }: any) {
  return (
    <button className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
      active ? "bg-card shadow-soft border border-border/40 text-primary" : "text-muted-foreground hover:bg-secondary"
    }`}>
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${active ? "bg-primary/10" : "bg-secondary"}`}>
        <Icon size={20} />
      </div>
      <span className="text-sm font-bold">{label}</span>
    </button>
  );
}
