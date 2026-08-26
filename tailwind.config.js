/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#0a0a0b",
        charcoal: "#151517",
        card: "#1c1c1f",
        line: "#2a2a2d",
        ink: "#f6f5f2",
        muted: "#9a9a9f",
        orange: "#ff5a1f",
        orangeDim: "#3a1c0e"
      },
      fontFamily: {
        display: ["Anton", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      borderRadius: {
        xl2: "20px"
      }
    }
  },
  plugins: []
};
