/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        earth: {
          50: '#fdfbf7',
          100: '#f7f4ea',
          200: '#eee6d1',
          300: '#e1d2b1',
          400: '#d0b98a',
          500: '#be9e69',
          600: '#ad8754',
          700: '#8f6a43',
          800: '#75543a',
          900: '#614633',
        },
      },
    },
  },
  plugins: [],
}
