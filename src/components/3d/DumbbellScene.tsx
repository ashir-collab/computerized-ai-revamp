"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Dumbbell from "@/components/3d/Dumbbell";
import { productState } from "@/lib/productState";

/** Local R3F canvas for the Products section 3D object. */
export default function DumbbellScene() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const st = ScrollTrigger.create({
      trigger: "#products",
      start: "top bottom",
      end: "bottom top",
      scrub: prefersReduced ? false : 1,
      onUpdate: (self) => {
        productState.progress = self.progress;
      },
    });

    // Reveal when the section enters view
    const revealST = ScrollTrigger.create({
      trigger: "#products",
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(productState, { reveal: 1, duration: 1.2, ease: "power3.out" });
      },
    });

    return () => {
      st.kill();
      revealST.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.5], fov: 42 }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 5]} intensity={1.8} />
        <directionalLight position={[-3, 2, 4]} intensity={0.9} color="#A9D8FF" />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#22D3EE" />
        <pointLight position={[3, 3, -2]} intensity={0.8} color="#ffffff" />
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.3}>
          <Dumbbell />
        </Float>
      </Canvas>
    </div>
  );
}
