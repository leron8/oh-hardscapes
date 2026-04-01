/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#f6f4ee',
          100: '#ece6d8',
          200: '#d9cfb0',
          300: '#c1b37f',
          400: '#ab9859',
          500: '#8d7b40',
          600: '#6f6031',
          700: '#564a27',
          800: '#3b331d',
          900: '#221e12',
        },
        stone: {
          50: '#f7f7f8',
          100: '#ececee',
          200: '#d5d6db',
          300: '#b6b8c2',
          400: '#8f94a5',
          500: '#6a7186',
          600: '#4e5568',
          700: '#3e4454',
          800: '#2a2e39',
          900: '#171a21',
        },
        moss: {
          50: '#f2f7f0',
          100: '#e0efda',
          200: '#bfe0b3',
          300: '#94c783',
          400: '#6dac59',
          500: '#4c8b3a',
          600: '#3a6f2c',
          700: '#2f5724',
          800: '#243d1b',
          900: '#172611',
        },
      },
      boxShadow: {
        hard: '0 18px 45px -18px rgba(0,0,0,.65)',
      },
    },
  },
  plugins: [],
}

