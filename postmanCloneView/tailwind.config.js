
// this is a minimal config to add fonts, it is not needed if we don't want to add downloaded custom fonts in mordern way.

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        Inter: ['Inter', 'sans-serif'], // custom font utility class in tailwind added by me 
      },
    },
  },
  plugins: [],
}