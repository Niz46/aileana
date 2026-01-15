/* eslint-disable @typescript-eslint/no-require-imports */
// tailwind.config.js
import { fontFamily as _fontFamily } from "tailwindcss/defaultTheme";

export const content = [
  "./pages/**/*.{js,ts,jsx,tsx}",
  "./src/**/*.{js,ts,jsx,tsx}",
];
export const darkMode = "class";
export const theme = {
  extend: {
    fontFamily: {
      sans: ["Inter", ..._fontFamily.sans],
    },
    colors: {
      "primary-dark": "#0a0b14",
      "surface-dark": "#161824",
      "surface-light": "#1e2132",
      "accent-blue": "#6366f1",
      "accent-purple": "#8b5cf6",
      "accent-pink": "#ec4899",
      "accent-cyan": "#06b6d4",
      "text-primary": "#f8fafc",
      "text-secondary": "#94a3b8",
      "text-tertiary": "#64748b",
      "muted": "rgba(255,255,255,0.06)",
      "theme-border": "rgba(255,255,255,0.08)",
      success: "#10B981",
      warning: "#F59E0B",
    },
    boxShadow: {
      "glow-blue": "0 8px 24px rgba(99,102,241,0.15)",
    },
    borderRadius: {
      "card": "14px",
    },
    keyframes: {
      fadeInUp: {
        "0%": { opacity: 0, transform: "translateY(12px)" },
        "100%": { opacity: 1, transform: "translateY(0)" },
      },
    },
    animation: {
      "fade-in-up": "fadeInUp 0.6s ease forwards",
    },
    screens: {
      "3xl": "1600px",
    },
  },
};
export const plugins = [
  require("@tailwindcss/forms"),
  require("@tailwindcss/typography"),
];
