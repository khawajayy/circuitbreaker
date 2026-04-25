/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./break.html",
    "./popup.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brutal-black': '#000000',
        'brutal-white': '#FFFFFF',
        'brutal-green': '#39FF14',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      gridTemplateColumns: {
        '20': 'repeat(20, minmax(0, 1fr))',
      }
    },
  },
  plugins: [],
}
