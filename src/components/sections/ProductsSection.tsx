"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/constants";
import { fadeRight, fadeUp, staggerContainer, VIEWPORT } from "@/lib/animations";
import { scrollToSection } from "@/lib/scroll";

const DumbbellScene = dynamic(
  () => import("@/components/3d/DumbbellScene"),
  { ssr: false }
);

export default function ProductsSection() {
  const featured = PRODUCTS[0];
  const upcoming = PRODUCTS.slice(1);

  return (
    <section
      id="products"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-white via-sky-50 to-background dark:from-ink-800 dark:via-ink-900 dark:to-background section-padding"
    >
      {/* heading */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="container text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Our Products
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
          Software people love to use
        </h2>
      </motion.div>

      <div className="container mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Left — 3D dumbbell */}
        <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[560px]">
          {/* glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,194,255,0.4),transparent_70%)] blur-2xl" />
          <DumbbellScene />
        </div>

        {/* Right — product UI (sits above the dumbbell as it drifts behind) */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="relative z-10"
        >
          <motion.span
            variants={fadeRight}
            className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-light backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-200"
          >
            Featured Product
          </motion.span>

          <motion.h3
            variants={fadeRight}
            className="mt-5 font-display text-4xl font-bold text-navy dark:text-sky-50 sm:text-5xl"
          >
            {featured.name}
          </motion.h3>
          <motion.p
            variants={fadeRight}
            className="mt-2 text-lg font-medium text-accent"
          >
            {featured.tagline}
          </motion.p>
          <motion.p
            variants={fadeRight}
            className="mt-4 max-w-md text-navy-muted dark:text-slate-400"
          >
            {featured.description}
          </motion.p>

          <motion.ul variants={fadeRight} className="mt-8 space-y-3">
            {featured.features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-accent text-navy">
                  <Check size={14} strokeWidth={3} />
                </span>
                <span className="text-navy-light dark:text-sky-200">{f}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeRight} className="mt-9">
            <Button size="lg" shimmer onClick={() => scrollToSection("contact")}>
              View Product
              <ArrowUpRight size={18} />
            </Button>
          </motion.div>

          {/* Future products — placeholder structure */}
          <motion.div
            variants={fadeRight}
            className="mt-10 flex flex-wrap gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-navy-muted dark:text-slate-400">
              More coming:
            </span>
            {upcoming.map((p) => (
              <span
                key={p.id}
                className="rounded-full border border-navy/10 bg-white/40 px-3 py-1 text-xs font-medium text-navy-muted backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-400"
              >
                {p.name} · {p.tagline}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
