import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "sans-serif"],
        display: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#050507",
          2: "#0a0a0f",
          3: "#0f0f1a",
        },
        surface: {
          DEFAULT: "#13131f",
          2: "#1a1a2e",
        },
        accent: {
          DEFAULT: "#6c63ff",
          2: "#a855f7",
          3: "#22d3ee",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.06)",
          2: "rgba(255,255,255,0.10)",
        },
      },
      animation: {
        "marquee": "marquee 20s linear infinite",
        "marquee-reverse": "marquee 20s linear infinite reverse",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(108,99,255,0.7)" },
          "50%": { boxShadow: "0 0 0 6px rgba(108,99,255,0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
