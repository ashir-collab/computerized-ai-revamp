"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Globe from "@/components/3d/Globe";
import { globeState } from "@/lib/globeState";
import { useLoading } from "@/components/providers/LoadingProvider";

/**
 * Phase 4 + 5 — one fixed, full-viewport canvas that holds the globe.
 * The globe itself moves/scales in 3D space (driven by ScrollTrigger) so the
 * DOM never reflows. It travels from the hero (right) to the Clients center,
 * settles, then scrolls away with the Clients section.
 */
export default function GlobeScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { markGlobeReady, loaded } = useLoading();

  // Scroll-driven progress across the Clients section
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const st = ScrollTrigger.create({
      trigger: "#clients",
      start: "top bottom",
      end: "bottom top",
      scrub: prefersReduced ? false : 1,
      onUpdate: (self) => {
        globeState.progress = self.progress;
      },
    });

    return () => st.kill();
  }, []);

  // Pointer parallax
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      globeState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      globeState.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Reveal entrance once the loader dismisses
  useEffect(() => {
    if (!loaded) return;
    const tween = gsap.to(globeState, {
      reveal: 1,
      duration: 1.6,
      ease: "power3.out",
    });
    if (wrapRef.current) {
      gsap.fromTo(
        wrapRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: "power2.out" }
      );
    }
    return () => {
      tween.kill();
    };
  }, [loaded]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-0"
    >
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        onCreated={() => markGlobeReady()}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 2, 4]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-3, -1, 2]} intensity={0.6} color="#A9D8FF" />
        <Globe />
      </Canvas>
    </div>
  );
}
