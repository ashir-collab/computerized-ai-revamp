"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * Light/dark toggle. Renders a stable placeholder until mounted so the markup
 * matches on the server (theme is unknown during SSR) and never mismatches.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "glass flex h-10 w-10 items-center justify-center rounded-xl text-navy transition-all hover:scale-105 hover:bg-white/60 dark:text-sky-100 dark:hover:bg-white/[0.1]",
        className
      )}
    >
      {/* Placeholder keeps layout stable before hydration resolves the theme */}
      {mounted ? (
        isDark ? (
          <Sun size={18} />
        ) : (
          <Moon size={18} />
        )
      ) : (
        <span className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
