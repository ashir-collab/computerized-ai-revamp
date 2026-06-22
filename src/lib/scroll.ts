import type Lenis from "@studio-freight/lenis";

/** Smoothly scroll to a section id, using Lenis when available. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: -10, duration: 1.3 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
