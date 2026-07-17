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
        void: "var(--void)",
        "void-deep": "var(--void-deep)",
        bone: "var(--bone)",
        "bone-dim": "var(--bone-dim)",
        raw: "var(--raw)",
        concrete: {
          900: "var(--concrete-900)",
          700: "var(--concrete-700)",
          500: "var(--concrete-500)",
          300: "var(--concrete-300)",
        },
      },
      fontFamily: {
        statement: ["var(--font-statement)", "Inter", "system-ui", "sans-serif"],
        editorial: ["var(--font-editorial)", "Georgia", "serif"],
      },
      maxWidth: {
        content: "1680px",
        prose: "34rem",
      },
      transitionTimingFunction: {
        settle: "var(--ease-settle)",
        veil: "var(--ease-veil)",
        weight: "var(--ease-weight)",
      },
    },
  },
  plugins: [],
};

export default config;
