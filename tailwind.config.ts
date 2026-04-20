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
        page: "#faf7f2",
        surface: "#fffcf7",
        fg: "#1c1917",
        muted: "#78716c",
        line: "#e7e5e4",
        primary: {
          DEFAULT: "#b8943f",
          hover: "#9a7a32",
          soft: "#faf6ee",
          muted: "rgba(184, 148, 63, 0.14)",
        },
        brass: "#c9a84c",
        secondary: "#f5f0e8",
      },
      fontFamily: {
        heading: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28, 25, 23, 0.05), 0 4px 20px rgba(28, 25, 23, 0.06)",
        "card-hover":
          "0 10px 28px rgba(28, 25, 23, 0.09), 0 4px 12px rgba(184, 148, 63, 0.12)",
        nav: "0 4px 24px rgba(28, 25, 23, 0.07)",
        glow: "0 8px 32px rgba(184, 148, 63, 0.22)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.85)",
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
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        "fade-up": "fade-up 0.7s ease forwards",
        float: "float 4s ease-in-out infinite",
      },
      backgroundSize: {
        "shimmer-size": "200% 100%",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
