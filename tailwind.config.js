/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Rubik', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
      },
      colors: {
        primary: '#0EA5E9',
        secondary: '#38BDF8',
        heat: '#F97316',
        'heat-red': '#EF4444',
        'cool-bg': '#F0F9FF',
        'cool-dark': '#0C4A6E',
      },
    },
  },
  plugins: [],
}
