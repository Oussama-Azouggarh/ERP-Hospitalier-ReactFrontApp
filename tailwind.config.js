/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C75',
          50:  '#E8F1F8',
          100: '#C5D9EC',
          200: '#9EBEDD',
          300: '#77A3CE',
          400: '#5A8DBF',
          500: '#0F4C75',
          600: '#0D4168',
          700: '#0A3357',
          800: '#072546',
          900: '#041735',
        },
        secondary: {
          DEFAULT: '#1B8FCE',
          light: '#4AAEDD',
          dark:  '#1472A8',
        },
        accent: {
          DEFAULT: '#00C896',
          light: '#33D4AB',
          dark:  '#009F78',
        },
        surface: {
          DEFAULT: '#F0F4F8',
          dark:    '#0F172A',
        },
        sidebar: {
          DEFAULT: '#0B2D4E',
          dark:    '#060F1A',
        },
        danger:  '#E53E3E',
        success: '#38A169',
        warning: '#D69E2E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        xl:  '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(15, 76, 117, 0.08)',
        'card-hover': '0 8px 32px 0 rgba(15, 76, 117, 0.16)',
        sidebar: '4px 0 24px 0 rgba(0,0,0,0.12)',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-in-out',
        'slide-in':   'slideIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%':   { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
