/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0B0F17",
        secondary: "#94A3B8",
        tertiary: "#111827",
        "black-100": "#0D131F",
        "black-200": "#090D15",
        "white-100": "#F8FAFC",
        "accent": "#3B82F6",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #050810",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};
