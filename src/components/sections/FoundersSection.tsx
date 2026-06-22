"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { FOUNDERS } from "@/lib/constants";
import { fadeLeft, fadeRight, staggerContainer, VIEWPORT } from "@/lib/animations";

// Swap with your own founder reel. Kept as a constant for easy replacement.
const VIDEO_SRC =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function FoundersSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplay (muted) when the video enters the viewport; pause when it leaves.
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(vid);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="founders"
      className="relative z-10 overflow-hidden bg-background section-padding"
    >
      {/* drifting background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-1/4 top-10 h-80 w-80 animate-gradient-drift rounded-full bg-[radial-gradient(circle,rgba(169,216,255,0.4),transparent_70%)] blur-3xl" />
      </div>

      <div className="container relative grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        {/* Left — founder intro */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <motion.span
            variants={fadeLeft}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Meet the Founder
          </motion.span>
          <motion.h2
            variants={fadeLeft}
            className="mt-3 font-display text-4xl font-bold text-navy dark:text-sky-50 sm:text-5xl"
          >
            {FOUNDERS.name}
          </motion.h2>
          <motion.p
            variants={fadeLeft}
            className="mt-2 text-lg font-medium text-navy-light dark:text-sky-200"
          >
            {FOUNDERS.title}
          </motion.p>
          <motion.p
            variants={fadeLeft}
            className="mt-6 max-w-lg text-lg leading-relaxed text-navy-muted dark:text-slate-400"
          >
            {FOUNDERS.vision}
          </motion.p>
          <motion.p
            variants={fadeLeft}
            className="mt-4 max-w-lg leading-relaxed text-navy-muted dark:text-slate-400"
          >
            {FOUNDERS.bio}
          </motion.p>
        </motion.div>

        {/* Right — video in premium glass container */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="relative"
        >
          {/* floating decorative orbs */}
          <div className="pointer-events-none absolute -left-6 -top-6 h-16 w-16 animate-float rounded-full bg-gradient-to-br from-sky-300 to-accent/70 opacity-70 blur-[1px]" />
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-24 w-24 animate-float rounded-full bg-gradient-to-br from-accent/50 to-sky-400/60 opacity-60 blur-[2px] [animation-delay:-3s]" />
          <div className="pointer-events-none absolute -right-10 top-1/3 h-10 w-10 animate-float rounded-full bg-sky-200 opacity-70 [animation-delay:-1.5s]" />

          {/* glow ring */}
          <div className="pointer-events-none absolute -inset-4 animate-pulse-glow rounded-[2.5rem] bg-[radial-gradient(circle,rgba(34,211,238,0.25),transparent_70%)] blur-2xl" />

          <div className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/30 p-2 shadow-glass-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
            <div className="relative overflow-hidden rounded-[1.4rem]">
              <video
                ref={videoRef}
                className="aspect-video w-full object-cover"
                muted
                loop
                playsInline
                preload="metadata"
                poster=""
                style={{
                  background:
                    "linear-gradient(135deg,#A9D8FF 0%,#EAF6FF 50%,#22D3EE 100%)",
                }}
              >
                <source src={VIDEO_SRC} type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-navy backdrop-blur dark:bg-ink-700/80 dark:text-sky-100">
                  <Play size={22} className="ml-1" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
