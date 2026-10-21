import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1017",
        rose: "#E4486F",
        "rose-deep": "#C9325A",
        petal: "#F9E7EB",
        porcelain: "#FFFBFA",
        wine: "#5E1B33",
        mauve: "#B98A98",
        sand: "#EFE4DF",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      maxWidth: {
        site: "1800px",
      },
    },
  },
  plugins: [],
};

export default config;
