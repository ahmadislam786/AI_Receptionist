/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        cyan: {
          DEFAULT: "#22d3ee",
        },
      },
      backgroundOpacity: {
        8: "0.08",
      },
    },
  },
  plugins: [],
};
