import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,hsl(var(--petal)/0.16),transparent_35%),radial-gradient(circle_at_85%_10%,hsl(var(--navy)/0.1),transparent_38%),linear-gradient(to_bottom,hsl(var(--background)),hsl(var(--surface)))]" />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-8">
        <div className="rounded-3xl border border-border/70 bg-card/80 p-8 shadow-sm backdrop-blur sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-petal">Contact</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let us help your school get started
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            Have a question, need pricing details, or want a quick walkthrough? Reach out and we will get back
            to you with the right setup plan.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="mailto:hello@schoolpetal.com"
              className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-petal/40 hover:text-petal"
            >
              <Mail className="h-4 w-4" />
              hello@schoolpetal.com
            </a>
            <a
              href="tel:+2348000000000"
              className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-petal/40 hover:text-petal"
            >
              <Phone className="h-4 w-4" />
              +234 800 000 0000
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground">
              <MapPin className="h-4 w-4" />
              Lagos, Nigeria
            </div>
          </div>
        </div>

        <form className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm sm:p-10" aria-label="Contact form">
          <h3 className="font-heading text-2xl font-semibold text-foreground">Send a message</h3>
          <p className="mt-2 text-sm text-muted-foreground">We usually reply within one business day.</p>

          <div className="mt-6 grid gap-4">
            <label className="space-y-2 text-sm font-medium text-foreground">
              Full name
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-petal/60"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-foreground">
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@school.com"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-petal/60"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-foreground">
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us what you need help with"
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-petal/60"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-petal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-petal/90"
          >
            Submit inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
