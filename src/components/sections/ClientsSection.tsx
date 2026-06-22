"use client";

import { motion } from "framer-motion";
import { Boxes } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { STATS, CLIENTS } from "@/lib/constants";
import { fadeUp, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Desktop placement of each stat around the settled globe
const STAT_POS = [
  "lg:absolute lg:left-1/2 lg:top-4 lg:-translate-x-1/2", // top
  "lg:absolute lg:right-[6%] lg:top-1/3", // right
  "lg:absolute lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2", // bottom
  "lg:absolute lg:left-[6%] lg:top-1/3", // left
  "lg:absolute lg:left-[12%] lg:bottom-[22%]", // diagonal
];

function LogoCard({ name }: { name: string }) {
  return (
    <div className="group mx-3 flex h-20 w-44 shrink-0 items-center justify-center gap-2.5 rounded-2xl border border-white/50 bg-white/40 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-white/70 hover:shadow-glow hover:brightness-110 dark:border-white/10 dark:bg-white/[0.06] dark:hover:bg-white/[0.1]">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-300 to-accent/70 text-navy">
        <Boxes size={18} />
      </span>
      <span className="font-display text-sm font-semibold text-navy-light dark:text-sky-200">
        {name}
      </span>
    </div>
  );
}

function Marquee({
  items,
  direction = "left",
}: {
  items: { id: number; name: string }[];
  direction?: "left" | "right";
}) {
  return (
    <div className="marquee-paused relative flex overflow-hidden py-2">
      <div
        className={cn(
          "flex w-max will-change-transform",
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        )}
      >
        {[...items, ...items].map((c, i) => (
          <LogoCard key={`${c.id}-${i}`} name={c.name} />
        ))}
      </div>
    </div>
  );
}

export default function ClientsSection() {
  const row1 = CLIENTS.slice(0, 6);
  const row2 = CLIENTS.slice(6, 12);

  return (
    <section id="clients" className="relative z-10">
      {/* Stat ring around the settled globe */}
      <div className="container relative flex min-h-screen flex-col justify-center py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mb-12 text-center lg:mb-0"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Trusted Worldwide
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
            Numbers That Speak for Themselves
          </h2>
        </motion.div>

        {/* Counters: absolute around globe on desktop, grid on mobile */}
        <div
          id="clients-stats"
          className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-8 lg:block lg:h-[520px] lg:max-w-none"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                i === STATS.length - 1 && "col-span-2",
                STAT_POS[i]
              )}
            >
              <Counter value={s.value} suffix={s.suffix} label={s.label} />
            </div>
          ))}
        </div>
      </div>

      {/* Dual marquee logo scroll */}
      <div className="relative space-y-4 pb-24">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-navy-muted dark:text-slate-400">
            Powering teams across the globe
          </p>
        </div>
        {/* edge fade masks */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
          <Marquee items={row1} direction="left" />
          <Marquee items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
