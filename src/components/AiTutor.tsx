"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Button } from "@/components/ui/button";
import { BrainCircuit } from "lucide-react";

export default function AiTutor() {
  return (
    <section id="ai-tutor" className="bg-navy py-20 text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — text */}
          <div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              A Personal Tutor for Every Student
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-foreground/70">
              Our AI tutor uses the Socratic method — asking guided questions instead of giving
              answers. It adapts difficulty in real time, creates visual models for struggling
              learners, and supports every subject on the Nigerian curriculum.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy-foreground/80">
              {[
                "Adaptive difficulty levels",
                "Visual models & diagrams",
                "24/7 availability",
                "Works on low bandwidth",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-petal/20 text-xs text-petal">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="petal" size="lg" className="px-8 py-6 text-base">
                See It In Action
              </Button>
            </div>
          </div>

          {/* Right — image */}
          <div className="flex justify-center">
            <DotLottieReact
              src="https://lottie.host/ca36cdf6-657a-4617-8f07-2d40566650d9/F01qeCRMpR.lottie"
              loop
              autoplay
              className="w-full drop-shadow-2xl"
              style={{ width: "90%", height: "90%", maxWidth: "1500px", maxHeight: "1500px" }}
              aria-label="AI Tutor chat interface animation"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
1234567