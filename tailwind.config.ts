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
        saffron: {
          50: "#fff8ef",
          100: "#ffefd9",
          200: "#fddab0",
          300: "#f4b56a",
          400: "#ffaa3d",
          500: "#f28c28",
          600: "#d66f0f",
          700: "#b2550b",
          800: "#8f4310",
          900: "#743811",
        },
      },
      fontFamily: {
        sans: [
          "Lato",
          "Avenir Next",
          "Avenir",
          "Segoe UI",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
