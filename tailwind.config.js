/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'paper': '#f5f2eb',
        'paper-alt': '#ebe6dc',
        'ink': '#121110',
        'ink-muted': '#645f57',
        'brand': '#ff4d00',
        'brand-hover': '#e04300',
        'dark': '#181715',
        'darker': '#121110',
      }
    },
  },
  plugins: [],
}
