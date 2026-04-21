import Link from "next/link";
import { Flower2, Lock, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_#ffe2e8_0%,_#fff5f7_40%,_#f7f9ff_75%,_#edf2ff_100%)] px-4 py-8 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-petal/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-6 right-0 h-80 w-80 rounded-full bg-navy/15 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 rounded-3xl border border-white/40 bg-white/70 p-4 shadow-2xl backdrop-blur md:grid-cols-2 md:p-6 lg:p-8">
        <section className="order-2 rounded-2xl bg-navy p-8 text-navy-foreground md:order-1">

          <h1 className="mt-6 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Welcome back to your school command center.
          </h1>
          <p className="mt-4 max-w-md text-sm text-white/80 sm:text-base">
            Track operations, connect with staff, and keep every parent update in one clean place.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              Keep announcements and class reports synced across your team.
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
              See your dashboards update instantly as tasks are completed.
            </div>
          </div>

          <p className="mt-8 text-sm text-white/80">
            New here?{" "}
            <Link href="/signup" className="font-semibold text-petal transition hover:text-petal/80">
              Create your account
            </Link>
          </p>
        </section>

        <section className="order-1 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-navy/10 md:order-2 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-navy">
              Back to home
            </Link>
            <div className="rounded-full bg-petal/10 p-2 text-petal">
              <Lock className="h-5 w-5" />
            </div>
          </div>

          <h2 className="font-heading text-2xl font-bold text-navy">Login</h2>
          <p className="mt-2 text-sm text-muted-foreground">Continue building smoother school operations.</p>

          <form className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" placeholder="Enter your email" className="h-11 pl-9" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs font-medium text-petal hover:text-petal/80">
                  Forgot password?
                </Link>
              </div>
              <Input id="password" type="password" placeholder="Enter your password" className="h-11" />
            </div>

            <Button variant="petal" className="h-11 w-full text-sm font-semibold">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Need an account?{" "}
            <Link href="/signup" className="font-semibold text-petal hover:text-petal/80">
              Sign up
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
