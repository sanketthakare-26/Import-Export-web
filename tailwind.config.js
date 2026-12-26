/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#eef4f8',
          100: '#d7e5f0',
          200: '#b0cbe0',
          300: '#7da8cb',
          400: '#4a83b0',
          500: '#2e6794',
          600: '#215178',
          700: '#194162',
          800: '#133B5C',
          900: '#0F2942',
          950: '#091A2B',
        },
        cream: '#FBF9F5',
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#F59E0B',
          400: '#D97706',
          500: '#B45309',
        },
        ink: '#13202E',
        muted: '#4B5D70',
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Tiro Devanagari Hindi"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -10px rgba(15, 41, 66, 0.14)',
        'card-hover': '0 14px 32px -12px rgba(15, 41, 66, 0.22)',
        soft: '0 2px 12px -4px rgba(19, 32, 46, 0.08)',
      },
      borderRadius: {
        xl: '0.7rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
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
