import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm neutral palette per design spec (§24): warm white / ivory /
        // beige / muted green / muted blue / dark charcoal.
        ivory: "#F7F3EC",
        beige: "#EFE9E0",
        "muted-green": "#8CA38C",
        "muted-blue": "#8FA3AE",
        charcoal: "#2E2A26",
      },
      fontFamily: {
        sans: ["Noto Sans JP", "Noto Sans KR", "sans-serif"],
        serif: ["Noto Serif JP", "Noto Sans KR", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
