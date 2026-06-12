/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0F4C81',
        'light-blue': '#1E88E5',
        gold: '#FFC107',
        sidebar: '#102A43',
        'bg-light': '#F5F7FA',
        'bg-dark': '#0D1B2A',
        'card-dark': '#1A2B3C',
        'border-dark': '#243447',
      },
      fontFamily: { sans: ['Poppins', 'sans-serif'] },
      animation: {
        fadeIn: 'fadeIn 0.6s ease forwards',
        slideUp: 'slideUp 0.5s ease forwards',
        slideLeft: 'slideLeft 0.4s ease forwards',
        pulse2: 'pulse2 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideLeft: { from: { opacity: '0', transform: 'translateX(-20px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        pulse2: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.05)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
}
