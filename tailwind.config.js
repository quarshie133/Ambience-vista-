/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E8783A',
        'primary-light': '#EFA076',
        'primary-dark': '#C45E22',
        text: '#2A2A2A',
        slate: '#5C6370',
        cream: '#FAFAF8',
        grey: '#F4F4F2',
        dark: '#1E1E1E',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
}
