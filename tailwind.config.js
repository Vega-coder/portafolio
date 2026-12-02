/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': '#ff6b00',
        'brand-hover': '#e66000',
        'dark': '#0f172a',
        'darker': '#0a0f1d'
      }
    },
  },
  plugins: [],
}
