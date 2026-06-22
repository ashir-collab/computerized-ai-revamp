"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { globeState } from "@/lib/globeState";

const RADIUS = 1.45;

/** Fibonacci-sphere point distribution for an even, premium dot globe. */
function useSpherePoints(count: number, radius: number) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return positions;
  }, [count, radius]);
}

export default function Globe() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const points = useSpherePoints(2600, RADIUS);

  // Cached reference to the Clients counters block we lock onto
  const statsEl = useRef<HTMLElement | null>(null);
  useEffect(() => {
    statsEl.current = document.getElementById("clients-stats");
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const g = group.current;
    const p = globeState.progress; // 0..1 across the Clients section
    const reveal = globeState.reveal;

    // enter: hero-right → shrink into the center of the counters, then stay
    // locked onto the counters block (no exit drift, no relative slide).
    const enter = THREE.MathUtils.clamp(p / 0.45, 0, 1);
    const eased = enter * enter * (3 - 2 * enter); // smoothstep

    // Convert the counters block's on-screen center into a world-space Y so the
    // globe stays glued to the numbers as they scroll.
    const cam = state.camera as THREE.PerspectiveCamera;
    const visibleH = 2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z;
    let trackedY = 0;
    const el = statsEl.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const centerFrac = (r.top + r.height / 2) / window.innerHeight; // 0..1
      trackedY = (0.5 - centerFrac) * visibleH;
    }

    // x: hero-right (1.7) → center (0). y: blend from hero level to locked-on.
    const targetX = 1.7 * (1 - eased);
    const targetY = THREE.MathUtils.lerp(0, trackedY, eased);
    g.position.set(targetX, targetY, 0);

    // Scale: large in hero → settle smaller, sitting amid the counters
    const baseScale = THREE.MathUtils.lerp(1.05, 0.6, eased) * reveal;
    g.scale.setScalar(baseScale);

    // Continuous slow rotation (always, even once settled)
    g.rotation.y += delta * 0.16;

    // Subtle parallax tilt toward pointer
    const tiltX = globeState.pointerY * 0.18;
    const tiltZ = globeState.pointerX * 0.1;
    g.rotation.x += (tiltX - g.rotation.x) * 0.05;
    g.rotation.z += (tiltZ - g.rotation.z) * 0.05;

    if (inner.current) {
      (inner.current.material as THREE.MeshStandardMaterial).opacity =
        0.18 * reveal;
    }
  });

  return (
    <group ref={group} position={[1.7, 0, 0]} scale={0.001}>
      {/* Inner translucent core for solidity */}
      <mesh ref={inner}>
        <sphereGeometry args={[RADIUS * 0.985, 64, 64]} />
        <meshStandardMaterial
          color="#CFE9FF"
          transparent
          opacity={0.18}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>

      {/* Dot point-cloud surface */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#2F8FE0"
          size={0.022}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>

      {/* Light wireframe latitude/longitude shell */}
      <mesh>
        <sphereGeometry args={[RADIUS * 1.002, 36, 24]} />
        <meshBasicMaterial
          color="#7CC2FF"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Atmosphere rim glow */}
      <mesh scale={1.16}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial
          color="#22D3EE"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh scale={1.32}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial
          color="#A9D8FF"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}
