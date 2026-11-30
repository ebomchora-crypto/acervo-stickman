/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07070a",
          900: "#0b0b0f",
          850: "#111116",
          800: "#17171d",
          700: "#202027",
          600: "#2b2b33",
          500: "#3a3a44",
        },
        bone: {
          100: "#f6f3ee",
          200: "#e8e3da",
          300: "#cfc8bd",
          400: "#a39b8f",
        },
        ember: {
          400: "#ff8a4c",
          500: "#ff5a1f",
          600: "#ef4310",
          700: "#c23309",
        },
        signal: {
          400: "#39e5b0",
          500: "#1ccb96",
          600: "#0fa87a",
        },
      },
      fontFamily: {
        display: ["'Sora'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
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
