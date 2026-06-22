"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { Logo } from "@/components/ui/Logo";
import { useLoading } from "@/components/providers/LoadingProvider";
import { EASE } from "@/lib/animations";

/** Deterministic pseudo-random so SSR and client match (no hydration jitter). */
function seeded(i: number, salt = 1) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Round to 2 decimals so the SSR string and the client string are identical. */
const round = (n: number) => Math.round(n * 100) / 100;

const PARTICLES = Array.from({ length: 26 }, (_, i) => ({
  left: round(seeded(i, 1) * 100),
  top: round(seeded(i, 2) * 100),
  size: round(2 + seeded(i, 3) * 4),
  delay: round(seeded(i, 4) * 3),
  duration: round(4 + seeded(i, 5) * 5),
}));

export default function Loader() {
  const { progress, loaded } = useLoading();
  const particles = useMemo(() => PARTICLES, []);

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(120% 120% at 50% 40%, #0F2747 0%, #08152B 55%, #050D1C 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 1, ease: EASE.inOut }}
        >
          {/* Floating particles */}
          {particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-accent/60 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.2, 0.9, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Soft glow behind logo */}
          <motion.div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(79,170,255,0.55) 0%, rgba(34,211,238,0.25) 35%, transparent 70%)",
              filter: "blur(20px)",
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.95, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo entrance */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: EASE.out }}
            >
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Logo variant="light" showText={false} className="scale-[1.8]" />
                </motion.div>
                <span className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
                  Computerized<span className="text-accent">.ai</span>
                </span>
              </div>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="mt-10 w-56"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE.out }}
            >
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-accent"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span>Loading experience</span>
                <span className="tabular-nums text-white/80">{progress}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
