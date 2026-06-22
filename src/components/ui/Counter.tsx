"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

/**
 * Counts up from 0 → value with GSAP the first time it enters the viewport.
 * Honors prefers-reduced-motion by snapping to the final value.
 */
export function Counter({
  value,
  suffix = "",
  label,
  className,
  numberClassName,
}: {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
  numberClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const proxy = { n: 0 };
    let tween: gsap.core.Tween | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Re-run the count-up each time the section scrolls into view
          tween?.kill();
          proxy.n = 0;
          setDisplay(0);
          tween = gsap.to(proxy, {
            n: value,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => setDisplay(Math.round(proxy.n)),
          });
        } else {
          // Reset so it animates again on the next entry
          tween?.kill();
          proxy.n = 0;
          setDisplay(0);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      tween?.kill();
      observer.disconnect();
    };
  }, [value]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <div
        className={cn(
          "font-display text-4xl font-bold tabular-nums text-navy sm:text-5xl",
          numberClassName
        )}
      >
        <span className="text-gradient">
          {display}
          {suffix}
        </span>
      </div>
      <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-navy-muted dark:text-slate-400 sm:text-sm">
        {label}
      </div>
    </div>
  );
}
