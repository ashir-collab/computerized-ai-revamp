import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Brand palette — bright, premium AI aesthetic.
        // These read CSS variables so they flip in dark mode (see globals.css).
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#A9D8FF", // sky blue
          foreground: "#0B1F3A",
        },
        accent: {
          DEFAULT: "#22D3EE", // cyan
          foreground: "#0B1F3A",
        },
        navy: {
          DEFAULT: "#0B1F3A",
          light: "#1E3A5F",
          muted: "#5B7494",
        },
        sky: {
          50: "#F5FBFF",
          100: "#EAF6FF",
          200: "#D2ECFF",
          300: "#A9D8FF",
          400: "#7CC2FF",
          500: "#4FAAFF",
        },
        cyan: {
          glow: "#22D3EE",
        },
        // Dark-mode surfaces — deep navy ladder used by `dark:` variants
        ink: {
          900: "#060D1A", // page background
          800: "#0A1322", // raised surface (was white sections)
          700: "#0E1B30", // elevated cards / hovers
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(34, 211, 238, 0.45)",
        "glow-lg": "0 0 80px -10px rgba(79, 170, 255, 0.55)",
        glass: "0 8px 32px -8px rgba(11, 31, 58, 0.12)",
        "glass-lg": "0 20px 60px -12px rgba(11, 31, 58, 0.18)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(125% 125% at 50% 10%, #FFFFFF 0%, #EAF6FF 45%, #D2ECFF 100%)",
        "soft-blue":
          "linear-gradient(135deg, #FFFFFF 0%, #EAF6FF 50%, #A9D8FF 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "marquee-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" },
        },
        "gradient-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -30px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "marquee-left": "marquee-left 70s linear infinite",
        "marquee-right": "marquee-right 70s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
        "gradient-drift": "gradient-drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;
