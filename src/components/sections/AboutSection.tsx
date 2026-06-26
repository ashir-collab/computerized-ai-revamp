"use client";

import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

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
        <circle
          cx="100"
          cy="100"
          r="20"
          fill={`url(#ab-${index})`}
          opacity="0.9"
        />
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
  // A <video> tag can't play a YouTube page — embed it via the iframe API.
  const YT_ID = "FgQXJ5MfEqk";

    const EMBED_SRC =
    `https://www.youtube.com/embed/${YT_ID}` +
    `?enablejsapi=1&mute=1&loop=1&playlist=${YT_ID}` +
    `&controls=1&rel=0&playsinline=1`;

    

  const videoRef = useRef<HTMLIFrameElement>(null);

  // Autoplay (muted) when the video enters the viewport; pause when it leaves.
  useEffect(() => {
    const iframe = videoRef.current;
    if (!iframe) return;
    const command = (func: string) =>
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*",
      );
    const observer = new IntersectionObserver(
      ([entry]) => command(entry.isIntersecting ? "playVideo" : "pauseVideo"),
      { threshold: 0.4 },
    );
    observer.observe(iframe);
    return () => observer.disconnect();
  }, []);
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
        {/* <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          About Us
        </span> */}
        <h2 className="mt-3 font-display uppercase text-3xl font-bold text-accent  sm:text-4xl">
        About Us
        </h2>
      </motion.div>

      <div className="container relative mt-20 space-y-24 lg:space-y-32 w-11/12 mx-auto">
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
              <iframe
                ref={videoRef}
                src={EMBED_SRC}
                className="aspect-video w-full"
                title="About Computerized.ai"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                style={{
                  background:
                    "linear-gradient(135deg,#A9D8FF 0%,#EAF6FF 50%,#22D3EE 100%)",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
