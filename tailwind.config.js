/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Cascadia Code"', '"Fira Code"', 'Consolas', 'monospace'],
      },
      colors: {
        midnight: {
          950: '#0b0c0f',
          900: '#11131a',
          800: '#1b1e29',
        },
        slateglass: {
          100: 'rgba(248, 250, 252, 0.7)',
          200: 'rgba(226, 232, 240, 0.7)',
        },
      },
      boxShadow: {
        lift: '0 24px 60px rgba(15, 23, 42, 0.18)',
        glow: '0 10px 30px rgba(244, 114, 182, 0.2)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out',
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
