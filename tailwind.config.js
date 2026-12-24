/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#eef6f1',
          100: '#d6e9dd',
          200: '#a8d2b8',
          300: '#72b48d',
          400: '#4C9B63',
          500: '#3a8552',
          600: '#2c6d44',
          700: '#215737',
          800: '#174D32',
          900: '#103824',
          950: '#0a2417',
        },
        cream: '#FAFAF5',
        gold: {
          50: '#fdf8eb',
          100: '#f9eccd',
          200: '#f0d694',
          300: '#E5B54A',
          400: '#d9a12f',
          500: '#bf8521',
        },
        ink: '#15271e',
        muted: '#43584c',
      },
      fontFamily: {
        display: ['Fraunces', '"Tiro Devanagari Hindi"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Devanagari"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 18px -10px rgba(16, 56, 36, 0.14)',
        'card-hover': '0 12px 30px -14px rgba(16, 56, 36, 0.2)',
        soft: '0 2px 10px -4px rgba(21, 39, 30, 0.07)',
      },
      borderRadius: {
        xl: '0.65rem',
        '2xl': '0.9rem',
        '3xl': '1.15rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
