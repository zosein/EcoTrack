const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        emerald: colors.emerald,
        gray: colors.slate,
      },
      fontFamily: {
  sans: ['Quicksand', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
