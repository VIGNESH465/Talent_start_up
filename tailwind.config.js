/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#e2b45a',
          dark: '#c89a3a',
          soft: '#f5e6c4',
        },
        surface: {
          DEFAULT: '#141414',
          2: '#1c1c1c',
          3: '#242424',
        },
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
