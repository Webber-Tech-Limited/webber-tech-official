export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1424',
        paper: '#F8F6F1',
        navy: {
          900: '#0B1424',
          800: '#111827',
          700: '#1A2438',
          600: '#24314A',
        },
        gold: {
          DEFAULT: '#C6A66B',
          light: '#D9C194',
          dark: '#A8894F',
        },
        muted: '#9299A5',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 30px 60px -40px rgba(11, 20, 36, 0.45)',
        lift: '0 24px 50px -30px rgba(11, 20, 36, 0.35)',
        gold: '0 20px 50px -30px rgba(198, 166, 107, 0.55)',
      },
      letterSpacing: {
        widest: '0.22em',
      },
    },
  },
}