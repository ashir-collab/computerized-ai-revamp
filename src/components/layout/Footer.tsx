"use client";

import { Logo } from "@/components/ui/Logo";
import { NAV_ITEMS, SERVICES, SOCIALS, SITE } from "@/lib/constants";
import { scrollToSection } from "@/lib/scroll";

export default function Footer() {
  const year = 2026; // build-time constant; avoids hydration drift

  return (
    <footer className="relative z-10 bg-background">
      {/* Glowing animated gradient divider */}
      <div className="relative h-[2px] w-full overflow-hidden bg-navy/5 dark:bg-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent opacity-70" />
        <div className="absolute inset-y-0 left-0 w-1/3 animate-marquee-left bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-muted dark:text-slate-400">
              {SITE.description}
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy dark:text-sky-100">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => scrollToSection(n.id)}
                    className="text-sm text-navy-muted transition-colors hover:text-accent dark:text-slate-400"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy dark:text-sky-100">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.num}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-left text-sm text-navy-muted transition-colors hover:text-accent dark:text-slate-400"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy dark:text-sky-100">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-navy-muted transition-colors hover:text-accent dark:text-slate-400"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy/10 pt-8 text-sm text-navy-muted dark:border-white/10 dark:text-slate-400 sm:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Built with intelligence · {SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
