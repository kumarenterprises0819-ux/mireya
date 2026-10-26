import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1017",
        rose: "#B03A6A",
        "rose-deep": "#8E2D55",
        petal: "#F9E7EB",
        porcelain: "#FFF8F3",
        wine: "#5E1B33",
        mauve: "#B98A98",
        sand: "#EFE4DF",
        linen: "#EDE7DA",
      },
      fontFamily: {
        display: ["var(--font-amandine)", "Georgia", "serif"],
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        detail: ["var(--font-rajdhani)", "system-ui", "sans-serif"],
        script: ["var(--font-zapfino)", "cursive"],
        didot: ["var(--font-didot)", "Didot", "Bodoni MT", "serif"],
        sans: ["var(--font-amandine)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        brand: "-0.03em", // Amandine tracking -30
        heading: "-0.04em", // Cormorant tracking -40
      },
      maxWidth: {
        site: "1800px",
      },
    },
  },
  plugins: [],
};

export default config;
