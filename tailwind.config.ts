import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#08060f",
        dusk: "#120c22",
        panel: "#150f26",
        neon: {
          purple: "#a855f7",
          violet: "#7c3aed",
          pink: "#ec4899",
          cyan: "#22d3ee",
          amber: "#f5b942",
        },
        haze: "#8b85a3",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        neon: "0 0 20px rgba(168,85,247,0.45), 0 0 60px rgba(168,85,247,0.15)",
        "neon-pink": "0 0 20px rgba(236,72,153,0.45), 0 0 60px rgba(236,72,153,0.15)",
        "neon-cyan": "0 0 20px rgba(34,211,238,0.45), 0 0 60px rgba(34,211,238,0.15)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(8,6,15,0) 0%, rgba(8,6,15,0.9) 85%, #08060f 100%)",
        "city-glow":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(168,85,247,0.25), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
