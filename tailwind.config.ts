import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#faf6f1",
          100: "#f4eadc",
          200: "#e5d1b8",
          300: "#d6b793",
          400: "#c9a274",
          500: "#bb8c54",
          600: "#9d6f39",
          700: "#775429",
          800: "#51371d",
          900: "#2b1d10"
        }
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
