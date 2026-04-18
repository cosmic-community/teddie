/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ted: {
          red: '#E62B1E',
          'red-dark': '#C4241A',
          black: '#000000',
          gray: {
            50: '#F9F9F9',
            100: '#F1F1F1',
            200: '#E5E5E5',
            300: '#D4D4D4',
            500: '#767676',
            700: '#4A4A4A',
            900: '#1A1A1A',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
      },
    },
  },
  plugins: [],
}