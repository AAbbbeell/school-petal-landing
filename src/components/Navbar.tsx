"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Flower2, ChevronDown } from "lucide-react";
import { navLinks } from "@/lib/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-glass shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-1xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <Flower2 className="h-7 w-7 text-petal" />
          <span className="font-heading text-xl font-bold text-navy">
            School <span className="text-petal">Petal</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <div key={l.label} className="group relative">
              <a
                href={l.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                {l.subLinks && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />}
              </a>

              {l.subLinks && (
                <div className="invisible absolute left-0 top-full z-50 mt-3 min-w-56 rounded-lg border border-border bg-background/95 p-2 opacity-0 shadow-xl backdrop-blur-sm transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {l.subLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="block rounded-md px-3 py-2 text-sm text-foreground/90 transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>


        {/* Mobile toggle */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 md:hidden">
          {navLinks.map((l) => (
            <div key={l.label} className="py-2">
              <a
                href={l.href}
                className="block py-1 text-sm font-medium text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
              {l.subLinks && (
                <div className="mt-1 space-y-1 border-l border-border pl-4">
                  {l.subLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="block py-1 text-sm text-muted-foreground"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Button variant="petal" className="mt-4 w-full" asChild>
            <a href="#pricing">Start Free Trial</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
