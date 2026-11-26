/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#102D24',
        mech: '#1E6548',
        lime: '#9CCB40',
        soft: '#F7F9F7',
        grey: '#E9EFEB',
        graph: '#252D29',
        mute: '#68756E',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Barlow Condensed', 'Arial Narrow', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      animation: {
        'fade-up': 'fadeUp .6s ease both',
        'fade-in': 'fadeIn .4s ease both',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
