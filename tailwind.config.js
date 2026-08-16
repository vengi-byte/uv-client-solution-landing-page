/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05070f',
          900: '#0a0f1e',
          800: '#0f1729',
          700: '#161f36',
          600: '#232e4a',
        },
        brand: {
          50: '#eef4ff',
          100: '#dbe7fe',
          200: '#bdd4fe',
          300: '#8fb8fd',
          400: '#5a92fa',
          500: '#3468f2',
          600: '#2147e6',
          700: '#1c37c9',
          800: '#1c2f9f',
          900: '#1c2c7d',
          950: '#141c4c',
        },
        sky: {
          accent: '#22d3ee',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,15,30,0.04), 0 8px 24px -8px rgba(10,15,30,0.10)',
        'card-lg': '0 2px 8px rgba(10,15,30,0.06), 0 24px 48px -16px rgba(16,30,70,0.18)',
        glow: '0 0 0 1px rgba(52,104,242,0.15), 0 20px 60px -20px rgba(33,71,230,0.45)',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'travel-x': {
          '0%': { left: '-14%', opacity: '0' },
          '8%': { opacity: '1' },
          '92%': { opacity: '1' },
          '100%': { left: '108%', opacity: '0' },
        },
        'travel-y': {
          '0%': { top: '-10%', opacity: '0' },
          '8%': { opacity: '1' },
          '92%': { opacity: '1' },
          '100%': { top: '108%', opacity: '0' },
        },
        'scale-glow': {
          '0%, 100%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.08)', filter: 'brightness(1.15)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        'travel-x': 'travel-x 3.2s linear infinite',
        'travel-y': 'travel-y 3.2s linear infinite',
        'scale-glow': 'scale-glow 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
