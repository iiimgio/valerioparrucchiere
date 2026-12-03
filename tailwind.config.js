/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        graphite: '#111315',
        slateMuted: '#5A606B',
        pearl: '#F5F6F8',
        bronze: '#9A6B3B',
        line: '#E4E7EC',
      },
    },
  },
  plugins: [],
};
