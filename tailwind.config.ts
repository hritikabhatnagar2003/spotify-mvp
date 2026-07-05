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
        spotify: {
          black: "#000000",
          base: "#121212",
          surface: "#181818",
          elevated: "#242424",
          highlight: "#2a2a2a",
          subdued: "#b3b3b3",
          muted: "#6a6a6a",
          green: "#1ed760",
          "green-hover": "#1fdf64",
        },
      },
      fontFamily: {
        circular: [
          "var(--font-circular)",
          "Circular Std",
          "Helvetica Neue",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
