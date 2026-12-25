import type { Config } from "next";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: "#071124", light: "#0d1f3c" },
        crimson: { DEFAULT: "#8f1d2c", light: "#ab2537" },
        pine: { DEFAULT: "#134632", light: "#1c5e44" },
        gold: { DEFAULT: "#e2b857", light: "#f3d47c" },
        ivory: "#f7f3eb",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
