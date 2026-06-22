"use client";

import { motion } from "framer-motion";
import { ABOUT_BLOCKS } from "@/lib/constants";
import { fadeLeft, fadeRight, fadeUp, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/utils";

/** Abstract animated SVG visual; varies palette/shape by index. */
function AbstractVisual({ index }: { index: number }) {
  const palettes = [
    ["#A9D8FF", "#22D3EE"],
    ["#7CC2FF", "#4FAAFF"],
    ["#22D3EE", "#A9D8FF"],
    ["#4FAAFF", "#7CC2FF"],
    ["#A9D8FF", "#4FAAFF"],
  ];
  const [c1, c2] = palettes[index % palettes.length];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-[2.5rem] border border-white/60 bg-white/30 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]" />
      <svg viewBox="0 0 200 200" className="relative h-full w-full p-6">
        <defs>
          <linearGradient id={`ab-${index}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={c1} />
            <stop offset="1" stopColor={c2} />
          </linearGradient>
        </defs>
        {/* concentric rotating rings */}
        <g
          style={{ transformOrigin: "100px 100px" }}
          className="origin-center animate-[spin_24s_linear_infinite]"
        >
          {[70, 54, 38].map((r, i) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={`url(#ab-${index})`}
              strokeWidth={1.5}
              strokeDasharray={i % 2 === 0 ? "6 10" : "2 8"}
              opacity={0.7 - i * 0.12}
            />
          ))}
        </g>
        {/* core */}
        <circle cx="100" cy="100" r="20" fill={`url(#ab-${index})`} opacity="0.9" />
        {/* orbiting dots */}
        {[0, 120, 240].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const R = 70;
          // Round so the SSR-serialized coordinate matches the client exactly
          // (raw trig output differs in the last float digits across runtimes).
          const round = (n: number) => Math.round(n * 1000) / 1000;
          return (
            <circle
              key={deg}
              cx={round(100 + Math.cos(rad) * R)}
              cy={round(100 + Math.sin(rad) * R)}
              r={5 - i}
              fill={c2}
            />
          );
        })}
      </svg>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden bg-white dark:bg-ink-800 section-padding"
    >
      {/* drifting blue blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[20%] h-72 w-72 animate-gradient-drift rounded-full bg-[radial-gradient(circle,rgba(169,216,255,0.35),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[15%] right-[12%] h-80 w-80 animate-gradient-drift rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_70%)] blur-3xl [animation-delay:-8s]" />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="container relative text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          About Us
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
          The story behind Computerized.ai
        </h2>
      </motion.div>

      <div className="container relative mt-20 space-y-24 lg:space-y-32">
        {ABOUT_BLOCKS.map((block, i) => {
          const flipped = i % 2 === 1;
          return (
            <div
              key={block.title}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              {/* Text */}
              <motion.div
                variants={flipped ? fadeRight : fadeLeft}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className={cn(flipped && "lg:order-2")}
              >
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                  {block.kicker}
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
                  {block.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-navy-muted dark:text-slate-400">
                  {block.body}
                </p>
              </motion.div>

              {/* Visual */}
              <motion.div
                variants={flipped ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className={cn(flipped && "lg:order-1")}
              >
                <AbstractVisual index={i} />
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
