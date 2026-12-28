import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B2A24",
        pink: "#FFB1C8",
        tomato: "#FF5A3C",
        mint: "#CBE6D8",
        butter: "#FFD25E",
        surface: "#113830",
        "surface-elevated": "#18463C",
        "surface-border": "rgba(255, 177, 200, 0.18)",
        "surface-border-bright": "rgba(255, 177, 200, 0.34)",
        "text-main": "#FFEFF3",
        "text-muted": "#A9CDBF",
        "text-subtle": "#86AE9F",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        display: ["Inter", "-apple-system", "BlinkMacSystemFont", "Helvetica Neue", "sans-serif"],
        mono: ["SF Mono", "JetBrains Mono", "ui-monospace", "Menlo", "Courier New", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.035em",
        normal: "0em",
        wide: "0.08em",
        widest: "0.18em",
      },
      lineHeight: {
        display: "0.88",
        tight: "0.95",
        relaxed: "1.6",
      },
      boxShadow: {
        "tactile-hover": "0 30px 60px -15px rgba(11, 42, 36, 0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
