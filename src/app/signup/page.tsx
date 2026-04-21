import Link from "next/link";
import { BadgeCheck, Flower2, Sparkles, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignupPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_right,_#dbe8ff_0%,_#eff5ff_35%,_#fff4f6_70%,_#ffe7ee_100%)] px-4 py-8 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-navy/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-petal/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 rounded-3xl border border-white/50 bg-white/75 p-4 shadow-2xl backdrop-blur md:grid-cols-2 md:p-6 lg:p-8">
        <section className="order-2 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-petal/20 md:order-1 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-navy">
              Back to home
            </Link>
            <div className="rounded-full bg-navy/10 p-2 text-navy">
              <UserRound className="h-5 w-5" />
            </div>
          </div>

          <h1 className="font-heading text-2xl font-bold text-navy">Create your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Get started in minutes and bring your entire school workflow into one place.
          </p>

          <form className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="full-name">Full name</Label>
              <Input id="full-name" type="text" placeholder="Enter your full name" className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="school-email">School email</Label>
              <Input
                id="school-email"
                type="email"
                placeholder="Enter your school email"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-password">Password</Label>
              <Input id="new-password" type="password" placeholder="Create a secure password" className="h-11" />
            </div>

            <Button variant="navyCta" className="h-11 w-full text-sm font-semibold">
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already a member?{" "}
            <Link href="/login" className="font-semibold text-petal hover:text-petal/80">
              Login
            </Link>
          </p>
        </section>

        <section className="order-1 rounded-2xl bg-gradient-to-br from-petal to-[#ff8cae] p-8 text-white md:order-2">

          <h2 className="mt-6 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Start your digital school operations journey.
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/90 sm:text-base">
            Join schools already using School Petal to reduce admin friction, improve parent trust, and speed up team communication.
          </p>

          <div className="mt-8 space-y-3 text-sm">
            <div className="flex items-start gap-3 rounded-xl bg-white/15 p-4 backdrop-blur-sm">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" />
              Unified dashboard for admin, teachers, and support staff.
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white/15 p-4 backdrop-blur-sm">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" />
              Parent communication tools ready on day one.
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white/15 p-4 backdrop-blur-sm">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" />
              Setup that feels simple, even for non-technical teams.
            </div>
          </div>

          <p className="mt-8 text-sm text-white/90">
            By signing up, you agree to our terms and privacy policy.
          </p>
        </section>
      </div>
    </main>
  );
}
