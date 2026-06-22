"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type Lenis from "@studio-freight/lenis";

type LoadingContextValue = {
  /** 0–100 progress shown by the loader. */
  progress: number;
  /** True once the loader has fully dismissed. */
  loaded: boolean;
  /** Called by the 3D globe once its assets/first frame are ready. */
  markGlobeReady: () => void;
};

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}

const FALLBACK_MS = 4200; // dismiss even if the globe never signals

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const globeReady = useRef(false);
  const rafRef = useRef<number | undefined>(undefined);

  const markGlobeReady = useCallback(() => {
    globeReady.current = true;
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Lock scroll while loading
    const lenis = () => (window as unknown as { lenis?: Lenis }).lenis;
    lenis()?.stop();
    document.documentElement.classList.add("overflow-hidden");

    const start = performance.now();
    let current = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      // Ease toward 90% over ~2s, then gate the last 10% on readiness.
      const ceiling =
        globeReady.current || elapsed > FALLBACK_MS ? 100 : 90;
      const target = Math.min(
        ceiling,
        (elapsed / 2000) * 90 + (ceiling === 100 ? 100 : 0)
      );
      current += (target - current) * 0.08;
      setProgress(Math.min(100, Math.round(current)));

      if (current >= 99.4) {
        setProgress(100);
        // Short hold at 100% before the cinematic fade-out
        window.setTimeout(() => {
          setLoaded(true);
          lenis()?.start();
          document.documentElement.classList.remove("overflow-hidden");
        }, 450);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      // No animation: reveal immediately
      setProgress(100);
      setLoaded(true);
      lenis()?.start();
      document.documentElement.classList.remove("overflow-hidden");
      return;
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <LoadingContext.Provider value={{ progress, loaded, markGlobeReady }}>
      {children}
    </LoadingContext.Provider>
  );
}
