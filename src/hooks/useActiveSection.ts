"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is currently active using a fixed detection line
 * near the top of the viewport. A section is active while its top has
 * scrolled above the line and the next section's top has not yet reached it.
 *
 * This is robust to sections that are taller than the viewport, unlike an
 * intersectionRatio comparison (where a tall section's visible fraction never
 * outweighs a shorter one's).
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const update = () => {
      // Detection line ~30% down the viewport.
      const line = window.innerHeight * 0.3;

      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = id;
      }

      // When scrolled to the very bottom, force the last section active —
      // a short final section may never cross the detection line.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1] ?? current;

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(",")]);

  return active;
}
