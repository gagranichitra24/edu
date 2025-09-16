/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.html",
    "./src/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFD166",
          green: "#06D6A0",
          orange: "#EF8354",
          dark: "#073B4C",
        },
      },
      fontFamily: {
        display: ["Baloo 2", "cursive"],
        body: ["Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cartoon: "4px 4px 0 0 #073B4C",
      },
      borderRadius: {
        bubble: "1.25rem",
      },
    },
  },
  plugins: [],
};


