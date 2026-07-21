import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F4EE",
        ink: {
          DEFAULT: "#16261F",
          soft: "#465049",
          faint: "#8B9088",
        },
        rule: "#DDD8C8",
        ledger: {
          DEFAULT: "#1F6F54",
          light: "#2F8F6E",
          dark: "#154D3A",
          tint: "#E4F0EA",
        },
        clay: {
          DEFAULT: "#C97A2B",
          tint: "#F7E9D8",
        },
        danger: {
          DEFAULT: "#B23A48",
          tint: "#F6E3E5",
        },
        card: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22, 38, 31, 0.06), 0 1px 1px rgba(22, 38, 31, 0.04)",
        lift: "0 8px 24px rgba(22, 38, 31, 0.10)",
      },
      borderRadius: {
        card: "10px",
      },
      backgroundImage: {
        "ledger-lines":
          "repeating-linear-gradient(to bottom, transparent, transparent 39px, #EFEBDD 40px)",
      },
    },
  },
  plugins: [],
};
export default config;
