import { Button } from "@/components/ui/button";
import { BrainCircuit } from "lucide-react";
import aiTutorImg from "@/assets/ai-tutor-chat.png";

export default function AiTutor() {
  return (
    <section id="ai-tutor" className="bg-navy py-20 text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left — text */}
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-petal/20">
              <BrainCircuit className="h-6 w-6 text-petal" />
            </div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              A Personal Tutor for Every Student
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-foreground/70">
              Our AI tutor uses the Socratic method — asking guided questions instead of giving
              answers. It adapts difficulty in real time, creates visual models for struggling
              learners, and supports every subject on the Nigerian curriculum.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy-foreground/80">
              {["Adaptive difficulty levels", "Visual models & diagrams", "24/7 availability", "Works on low bandwidth"].map((t) => (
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
            <img
              src={aiTutorImg}
              alt="AI Tutor chat interface showing adaptive learning conversation"
              className="w-full max-w-sm drop-shadow-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
