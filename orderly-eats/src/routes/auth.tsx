import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoginForm } from "@/components/LoginForm";
import { RegisterForm } from "@/components/RegisterForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils } from "lucide-react";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-cream dark:bg-gradient-dark-warm">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-[450px] animate-scale-in">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-warm text-primary-foreground shadow-warm transition-transform group-hover:rotate-[-6deg]">
                <span className="text-xl">🍴</span>
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">Forkful</span>
            </Link>
            <h1 className="font-display text-3xl font-semibold tracking-tight">Welcome to the table</h1>
            <p className="text-muted-foreground mt-2">Premium food preorder & pickup</p>
          </div>

          <Card className="border-none shadow-premium rounded-[2.25rem] overflow-hidden bg-card/95 backdrop-blur-2xl ring-1 ring-primary/10 max-w-xl mx-auto">
            <div className="p-6 sm:p-8">
              <Tabs defaultValue="login" className="w-full">

                {/* Tabs Header */}
                <TabsList className="grid w-full grid-cols-2 gap-1 rounded-full p-1 bg-secondary/40 mb-8 h-auto">

                  <TabsTrigger
                    value="login"
                    className="
            rounded-full py-3 px-4 text-sm font-semibold transition-all duration-300
            data-[state=active]:bg-background
            data-[state=active]:text-primary
            data-[state=active]:shadow-md
            data-[state=inactive]:text-muted-foreground
          "
                  >
                    Login
                  </TabsTrigger>

                  <TabsTrigger
                    value="register"
                    className="
            rounded-full py-3 px-4 text-sm font-semibold transition-all duration-300
            data-[state=active]:bg-background
            data-[state=active]:text-primary
            data-[state=active]:shadow-md
            data-[state=inactive]:text-muted-foreground
          "
                  >
                    Register
                  </TabsTrigger>

                </TabsList>

                {/* Login Content */}
                <TabsContent
                  value="login"
                  className="mt-0 focus-visible:outline-none focus-visible:ring-0"
                >
                  <div className="text-center mb-6">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Welcome Back
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm">
                      Sign in to continue your orders
                    </p>
                  </div>

                  <LoginForm />
                </TabsContent>

                {/* Register Content */}
                <TabsContent
                  value="register"
                  className="mt-0 focus-visible:outline-none focus-visible:ring-0"
                >
                  <div className="text-center mb-6">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Create Account
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm">
                      Register and start ordering today
                    </p>
                  </div>

                  <RegisterForm />
                </TabsContent>

              </Tabs>
            </div>
          </Card>

          <p className="text-center mt-8 text-sm text-muted-foreground">
            By continuing, you agree to our <a href="#" className="underline hover:text-foreground">Terms of Service</a> and <a href="#" className="underline hover:text-foreground">Privacy Policy</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
