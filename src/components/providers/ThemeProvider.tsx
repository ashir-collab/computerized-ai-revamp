"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

/**
 * Wraps next-themes with the `class` strategy so Tailwind's `dark:` variants
 * (darkMode: ["class"]) react to the html element's class. Defaults to the
 * user's system preference and persists their choice in localStorage.
 */
export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}
