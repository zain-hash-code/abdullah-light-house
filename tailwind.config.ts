import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#0c0a09", // Obsidian Showroom deep backdrop
        surface: "#161311", // Showroom velvet card surface
        "surface-elevated": "#211c18", // Display plinth / elevated panel
        fg: "#fafaf9", // High contrast warm off-white (WCAG AAA compliant)
        muted: "#a8a29e", // Soft stone secondary text (WCAG AA compliant)
        line: "rgba(212, 175, 55, 0.16)", // Delicate brass hairline border
        "line-dim": "rgba(255, 255, 255, 0.08)", // Subtle divider
        primary: {
          DEFAULT: "#d4af37", // Polished Imperial Brass
          hover: "#e6c35c",
          soft: "rgba(212, 175, 55, 0.12)",
          muted: "rgba(212, 175, 55, 0.22)",
        },
        brass: "#c9a84c",
        amber: {
          warm: "#f59e0b",
          glow: "rgba(245, 158, 11, 0.35)",
        },
        crystal: {
          DEFAULT: "#fef08a",
          highlight: "#ffffff",
        },
        secondary: "#12100e",
      },
      fontFamily: {
        heading: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        showroom: "0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(212, 175, 55, 0.12)",
        "showroom-hover": "0 20px 40px -12px rgba(0, 0, 0, 0.95), 0 0 24px -2px var(--glow-ambient, rgba(212, 175, 55, 0.28)), 0 0 0 1px rgba(212, 175, 55, 0.35)",
        nav: "0 4px 30px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(212, 175, 55, 0.15)",
        glow: "0 0 25px var(--glow-ambient, rgba(212, 175, 55, 0.35))",
        "glow-lg": "0 0 50px var(--glow-ambient, rgba(212, 175, 55, 0.45))",
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(212, 175, 55, 0.12)",
        "card-hover": "0 12px 32px -4px rgba(0, 0, 0, 0.85), 0 0 20px var(--glow-ambient, rgba(212, 175, 55, 0.25)), 0 0 0 1px rgba(212, 175, 55, 0.32)",
        spec: "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 14px rgba(0, 0, 0, 0.5)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
      },
      animation: {
        shimmer: "shimmer 4s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
