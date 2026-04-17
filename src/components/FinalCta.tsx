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

        <div className="mt-10 grid gap-3 text-left sm:grid-cols-3">
          <a
            href="mailto:hello@schoolpetal.com"
            className="rounded-lg border border-navy-foreground/20 bg-navy-foreground/5 px-4 py-3 transition-colors hover:bg-navy-foreground/10"
          >
            <span className="flex items-center gap-2 text-xs uppercase tracking-wide text-navy-foreground/70">
              <Mail className="h-4 w-4" /> Email
            </span>
            <span className="mt-1 block text-sm font-semibold text-navy-foreground">
              hello@schoolpetal.com
            </span>
          </a>

          <a
            href="tel:+2348000000000"
            className="rounded-lg border border-navy-foreground/20 bg-navy-foreground/5 px-4 py-3 transition-colors hover:bg-navy-foreground/10"
          >
            <span className="flex items-center gap-2 text-xs uppercase tracking-wide text-navy-foreground/70">
              <Phone className="h-4 w-4" /> Phone
            </span>
            <span className="mt-1 block text-sm font-semibold text-navy-foreground">
              +234 800 000 0000
            </span>
          </a>

          <a
            href="https://wa.me/2348000000000"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-navy-foreground/20 bg-navy-foreground/5 px-4 py-3 transition-colors hover:bg-navy-foreground/10"
          >
            <span className="flex items-center gap-2 text-xs uppercase tracking-wide text-navy-foreground/70">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </span>
            <span className="mt-1 block text-sm font-semibold text-navy-foreground">
              Chat with Support
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
