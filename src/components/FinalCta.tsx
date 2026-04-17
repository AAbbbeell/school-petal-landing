import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

export default function FinalCta() {
  return (
    <section className="bg-navy py-20 text-navy-foreground">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
          Your School Deserves Better. <span className="text-petal">Start Today — Free.</span>
        </h2>
        <p className="mt-4 text-lg text-navy-foreground/70">
          Live in 7 days. No credit card required. Full onboarding support included.
        </p>
        <div className="mt-8">
          <Button variant="petal" size="lg" className="px-10 py-7 text-lg gap-2" asChild>
            <a href="#pricing">
              Start Your Free Trial <ArrowRight className="h-5 w-5" />
            </a>
          </Button>
        </div>

       
      </div>
    </section>
  );
}
