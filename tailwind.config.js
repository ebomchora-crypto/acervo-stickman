/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0C0C0C",
          900: "#111111",
          850: "#161616",
          800: "#1b1b1b",
          700: "#222222",
          600: "#292725",
          500: "#3a3734",
        },
        bone: {
          100: "#F3F0EA",
          200: "#D6D2CA",
          300: "#b7b2a8",
          400: "#9A958D",
        },
        ember: {
          400: "#FF7A45",
          500: "#FF4A1C",
          600: "#e8400f",
          700: "#c23309",
        },
        signal: {
          400: "#4ade80",
          500: "#22C55E",
          600: "#16A34A",
        },
      },
      fontFamily: {
        display: ["'Bricolage Grotesque'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        hand: ["'Caveat'", "cursive"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,90,31,0.25), 0 20px 60px -15px rgba(255,90,31,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 10px 30px -12px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
