/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        alabaster: '#FAF8F5',
        sand: '#F2EDE4',
        obsidian: '#141413',
        anthracite: '#1C1B1A',
        taupe: '#6E6A63',
        champagne: '#B8925A',
        'champagne-dark': '#9E7A45',
        linen: '#E5DFD5',
      },
    },
  },
  plugins: [],
};
