"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/constants";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReduced(prefersReduced);
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${SERVICES.length * 100}%`,
        pin: panelRef.current,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            SERVICES.length - 1,
            Math.floor(self.progress * SERVICES.length)
          );
          setActive(idx);
        },
      });
      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Reduced-motion fallback: a simple stacked list
  if (reduced) {
    return (
      <section id="services" className="relative z-10 bg-white dark:bg-ink-800 section-padding">
        <div className="container pt-3">
          <SectionHeading />
        </div>
        <div className="container mt-16 space-y-16">
          {SERVICES.map((s) => (
            <div key={s.num} className="flex items-start gap-8">
              <span className="font-display text-6xl font-bold text-sky-200">
                {s.num}
              </span>
              <div>
                <h3 className="font-display text-3xl font-bold text-navy dark:text-sky-50">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-lg text-navy-muted dark:text-slate-400">{s.description}</p>
                <ul className="mt-4 grid max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-navy-muted dark:text-slate-400">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative z-10 bg-white dark:bg-ink-800"
    >
      <div
        ref={panelRef}
        className="relative flex h-screen flex-col overflow-hidden will-change-transform"
      >
        {/* Drifting gradient blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[15%] top-[20%] h-96 w-96 animate-gradient-drift rounded-full bg-[radial-gradient(circle,rgba(169,216,255,0.45),transparent_70%)] blur-3xl" />
          <div className="absolute right-[12%] bottom-[15%] h-[28rem] w-[28rem] animate-gradient-drift rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_70%)] blur-3xl [animation-delay:-6s]" />
        </div>

        <div className="container relative flex flex-1 flex-col justify-center">
          <SectionHeading />

          <div className="relative mt-10 grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
            {/* Enormous number */}
            <div className="relative h-[7rem] w-full sm:h-[12rem] lg:h-[18rem] lg:w-[26rem]">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={SERVICES[active].num}
                  initial={{ opacity: 0, scale: 0.7, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, scale: 1.1, clipPath: "inset(100% 0 0 0)" }}
                  transition={{ duration: 0.6, ease: EASE.out }}
                  className="absolute inset-0 select-none bg-gradient-to-br from-sky-200 to-sky-300/40 bg-clip-text font-display text-[7rem] font-extrabold leading-none text-transparent sm:text-[12rem] lg:text-[18rem]"
                >
                  {SERVICES[active].num}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Title + description */}
            <div className="relative min-h-[10rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={SERVICES[active].title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: EASE.out }}
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                    Service {SERVICES[active].num}
                  </span>
                  <h3 className="mt-3 font-display text-4xl font-bold text-navy dark:text-sky-50 sm:text-5xl lg:text-6xl">
                    {SERVICES[active].title}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-navy-muted dark:text-slate-400">
                    {SERVICES[active].description}
                  </p>
                  <ul className="mt-6 flex w-full gap-2.5 ">
                    {SERVICES[active].features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-navy-muted dark:text-slate-400"
                      >
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-sky-400 to-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Progress indicators */}
          <div className="mt-8 flex items-center gap-3">
            {SERVICES.map((s, i) => (
              <div key={s.num} className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === active
                      ? "w-10 bg-gradient-to-r from-sky-400 to-accent"
                      : "w-4 bg-navy/15 dark:bg-white/15"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading() {
  return (
    <div>
      <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        What We Do
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
        Services engineered for impact
      </h2>
    </div>
  );
}
