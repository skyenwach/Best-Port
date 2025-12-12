/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B1F3B',
          dark: '#0B1F3B',
        },
        secondary: '#2C5282',
        accent: '#F7B801',
      },
      fontFamily: {
        'poppins': ['var(--font-poppins)', 'Poppins', 'sans-serif'],
        'satoshi': ['Satoshi', 'sans-serif'],
      },
      backdropBlur: {
        xs: '12px',
      },
    },
  },
  plugins: [],
}