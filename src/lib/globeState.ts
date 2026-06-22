// Mutable, render-loop-friendly state shared between the GSAP ScrollTrigger
// (which writes) and the R3F Globe's useFrame (which reads). Kept outside React
// state to avoid re-renders every frame.

export const globeState = {
  /** 0 = hero (right, large) → 1 = settled in Clients center (smaller). */
  progress: 0,
  /** Normalized pointer (-1..1) for subtle parallax tilt. */
  pointerX: 0,
  pointerY: 0,
  /** 0→1 entrance reveal once the loader dismisses. */
  reveal: 0,
};
