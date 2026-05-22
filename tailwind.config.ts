import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rp: {
          gold: "#c8a96e",
          "gold-bright": "#e8cc92",
          "gold-deep": "#8a6f3d",
          bg0: "#050811",
          bg1: "#0a0e1c",
          bg2: "#111729",
          bg3: "#1a2138",
          ivory: "#f0e9d8",
          silver: "#c4cad6",
          ink: "#7a8093",
          "ink-dim": "#4d5468",
          emerald: "#5eb89e",
          ruby: "#d76673",
          amethyst: "#9b7ec0",
          azure: "#6fa8d1",
          p1: "#c8a96e",
          p2: "#5eb89e",
          p3: "#9b7ec0",
          p4: "#6fa8d1",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        display: ["var(--font-el-messiri)", "var(--font-tajawal)", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        eyebrow: "0.35em",
        label: "0.12em",
      },
      borderRadius: {
        xl2: "20px",
        xl3: "24px",
      },
      boxShadow: {
        /** Soft gold lift — CTAs & highlights only */
        gold: "0 4px 24px -6px rgba(200, 169, 110, 0.18)",
        /** Minimal card lift — no heavy black drop */
        card: "0 2px 16px -4px rgba(0, 0, 0, 0.18)",
        /** Inner rim glow */
        rim: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
        /** Logo halo — subtle, not muddy */
        logo: "0 0 32px -8px rgba(200, 169, 110, 0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
