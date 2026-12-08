/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#de2c4d",
        // Lighter tint of primary for text on dark backgrounds (~5.7:1 on stone-900)
        "primary-light": "#f0647d",
        secondary: "#fb923c",
      },
      fontFamily: {
        // Must match the family loaded in src/index.css
        averia: ["Averia Serif Libre", "serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
          "2xl": "6rem",
        },
      },
    },
  },

  plugins: [],
};
