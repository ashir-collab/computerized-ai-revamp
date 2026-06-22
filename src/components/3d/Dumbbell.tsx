"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { productState } from "@/lib/productState";

/** Procedural dumbbell: a chrome handle with stacked sky-blue weight plates. */
function WeightStack({ x }: { x: number }) {
  const dir = Math.sign(x);
  // plate radii from inner (large) to outer (small)
  const plates = [
    { r: 0.95, w: 0.22, c: "#4FAAFF" },
    { r: 0.78, w: 0.2, c: "#7CC2FF" },
    { r: 0.6, w: 0.18, c: "#A9D8FF" },
  ];
  let offset = Math.abs(x);
  return (
    <group>
      {plates.map((p, i) => {
        const px = dir * offset;
        offset += p.w + 0.04;
        return (
          <mesh
            key={i}
            position={[px, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[p.r, p.r, p.w, 48]} />
            <meshStandardMaterial
              color={p.c}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Dumbbell() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const g = group.current;
    const p = productState.progress;
    const reveal = productState.reveal;
    const t = state.clock.elapsedTime;

    // Rotate on Y tied to scroll progress (+ a gentle constant drift)
    g.rotation.y = p * Math.PI * 2 * 1.4 + t * 0.12;
    g.rotation.z = Math.sin(t * 0.4) * 0.06;

    // Idle float + slow downward travel through the section
    const float = Math.sin(t * 1.1) * 0.12;
    g.position.y = THREE.MathUtils.lerp(0.6, -1.8, p) + float;

    // Reveal scale
    g.scale.setScalar(THREE.MathUtils.lerp(0.0, 1, reveal));
  });

  return (
    <group ref={group} scale={0.001}>
      {/* Handle bar */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 3.0, 32]} />
        <meshStandardMaterial color="#DCEBFA" metalness={0.55} roughness={0.3} />
      </mesh>
      {/* Knurled grip */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 1.1, 32]} />
        <meshStandardMaterial color="#9CC6F0" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Collars */}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.16, 32]} />
          <meshStandardMaterial color="#22D3EE" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <WeightStack x={1.15} />
      <WeightStack x={-1.15} />
    </group>
  );
}
