/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Marrom — cor predominante (chocolate e café)
        cacau: {
          950: '#1A0F0A',
          900: '#24150E',
          800: '#2F1C13',
          700: '#432A1D',
          600: '#5C3A28',
          500: '#7A5038',
          400: '#9A6F55',
        },
        // Fundos claros
        creme: {
          50: '#FBF7F1',
          100: '#F5EDE2',
          200: '#EADCC8',
          300: '#DCC7AB',
        },
        // Rosa — detalhes
        rosa: {
          300: '#EFC6C6',
          400: '#E2A6A8',
          500: '#C97F84',
        },
        // Vermelho — destaques estratégicos (preços, chamadas)
        cereja: {
          500: '#A8282E',
          600: '#8E1F25',
          700: '#731A1F',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '3px',
      },
      letterSpacing: {
        label: '0.22em',
      },
      maxWidth: {
        site: '1240px',
      },
      transitionTimingFunction: {
        suave: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
