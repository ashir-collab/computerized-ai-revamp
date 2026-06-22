import { cn } from "@/lib/utils";

/**
 * Computerized.ai wordmark + glyph.
 * `variant` controls text color so it reads on both dark (loader) and light surfaces.
 */
export function Logo({
  className,
  variant = "dark",
  showText = true,
}: {
  className?: string;
  variant?: "dark" | "light";
  showText?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden>
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7CC2FF" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="20"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="4"
          />
          <circle cx="32" cy="32" r="7" fill="url(#logo-grad)" />
          <path
            d="M32 12 v8 M32 44 v8 M12 32 h8 M44 32 h8"
            stroke="url(#logo-grad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showText && (
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            variant === "dark" ? "text-navy dark:text-sky-100" : "text-white"
          )}
        >
          Computerized
          <span className="text-accent">.ai</span>
        </span>
      )}
    </div>
  );
}
