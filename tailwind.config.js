/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F38A53',
        'primary-light': '#F8A87D',
        'primary-dark': '#D6723E',
        text: '#3A3C3E',
        slate: '#7C8083',
        cream: '#FAFAF8',
        grey: '#F4F4F2',
        dark: '#1E1E1E',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
    },
  },
}
