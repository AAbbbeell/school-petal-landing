import { Flower2 } from "lucide-react";
import { navLinks } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-surface py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="columns-1 gap-6 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5">
            {navLinks.map((section) => (
              <div key={section.label} className="mb-6 break-inside-avoid">
                <a
                  href={section.href}
                  className="font-heading text-sm font-semibold text-foreground transition-colors hover:text-petal"
                >
                  {section.label}
                </a>
                {section.subLinks && (
                  <ul className="mt-3 space-y-2">
                    {section.subLinks.map((subLink) => (
                      <li key={subLink.label}>
                        <a
                          href={subLink.href}
                          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {subLink.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 School Petal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
