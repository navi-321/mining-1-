/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          DEFAULT: '#0F1F17',
          deep: '#0A1510',
          mid: '#162B20',
          light: '#1E3A2A',
        },
        coral: {
          DEFAULT: '#E07A5F',
          light: '#E89A85',
          dark: '#C45A3F',
        },
        cream: {
          DEFAULT: '#F5F1EB',
          dim: '#E8E2D8',
        },
        sage: {
          DEFAULT: '#6B7B6C',
          light: '#8A9A8B',
          dark: '#4A5A4B',
        },
      },
      fontSize: {
        '2xs': '0.625rem',
        '3xl-display': '2rem',
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};