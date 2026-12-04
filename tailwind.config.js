/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        lime: '#FAF9F6',
        stone: '#F2EFE9',
        ink: '#121211',
        taupe: '#57534E',
        bronze: '#9E7240',
        hairline: '#E2DDD5',
      },
    },
  },
  plugins: [],
};
