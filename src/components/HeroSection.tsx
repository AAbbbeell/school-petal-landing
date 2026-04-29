"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Button } from "@/components/ui/button";
import { Play, School, Clock, Globe, Shield } from "lucide-react";

const badges = [
  { icon: School, text: "400+ Schools Onboarded" },
  { icon: Shield, text: "99.9% Uptime" },
  { icon: Clock, text: "Live in 7 Days" },
  { icon: Globe, text: "Nigerian-Built, Globally Ready" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Decorative gradient blob */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-petal/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div className="text-center lg:text-left">
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Run Your Entire School —{" "}
              <span className="text-petal">From One Intelligent Platform</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
              Connect admins, teachers, parents, and students on a single ecosystem. Automate fees,
              results, HR, e-learning, and more — so you can focus on what matters.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button variant="petal" size="lg" className="px-8 py-6 text-base" asChild>
                <a href="#pricing">Start Free Trial</a>
              </Button>
              <Button
                variant="petalOutline"
                size="lg"
                className="px-8 py-6 text-base gap-2"
                asChild
              >
                <a href="#ai-tutor">
                  <Play className="h-4 w-4" /> Watch Demo
                </a>
              </Button>
            </div>
          </div>

          {/* Right — hero image */}
          <div className="flex justify-center">
            <div className="hero-dashboard-wrap" style={{ width: "90%", height: "90%", maxWidth: "1000px", maxHeight: "1000px" }}>
              <DotLottieReact
                src="https://lottie.host/f0111686-0d97-4039-971b-74efbff7d647/1lJfC7XvPC.lottie"
                loop
                autoplay
                className="hero-dashboard-motion w-full h-full drop-shadow-2xl"
                style={{ width: "100%", height: "100%" }}
                aria-label="School Petal animated dashboard preview"
              />
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.text}
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-center"
            >
              <b.icon className="h-5 w-5 shrink-0 text-petal" />
              <span className="text-sm font-medium text-foreground">{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
