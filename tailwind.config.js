/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'void': '#030014',
        'cosmic': '#0d0225',
        'nebula': '#2A0E61',
        'brand': '#a855f7',
        'brand-cyan': '#22d3ee',
      }
    },
  },
  plugins: [],
}
