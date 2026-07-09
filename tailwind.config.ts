import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        odin: {
          black: "#050505",
          softBlack: "#111111",
          red: "#9E1717",
          darkRed: "#5A0A0A",
          deepRed: "#2A0505",
          blood: "#B91C1C",
          orange: "#FF6A00",
          ember: "#FFB000",
          gold: "#F5C542",
          white: "#F8F8F8",
          muted: "#A3A3A3",
          line: "rgba(255,255,255,0.14)",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "var(--font-anton)", "Impact", "sans-serif"],
        impact: ["var(--font-anton)", "Impact", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        ember: "0 0 32px rgba(255,106,0,0.34)",
        blood: "0 0 42px rgba(185,28,28,0.32)",
      },
      backgroundImage: {
        "odin-radial": "radial-gradient(circle at 50% 35%, rgba(255,106,0,0.28), rgba(90,10,10,0.32) 34%, rgba(5,5,5,0.94) 72%)",
      },
    },
  },
  plugins: [],
};

export default config;
