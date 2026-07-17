/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#14171C",
        surface: "#1B1F27",
        elevated: "#232833",
        border: "#2E3440",
        ember: "#FF6B35",
        emberdim: "#C24E22",
        steel: "#4FA8FF",
        xp: "#3ECF8E",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
