export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12192B',
        paper: '#F3F0E8',
        navy: { 900: '#0C1424', 800: '#152036', 700: '#1C2B48' },
        electric: { DEFAULT: '#2F6BFF', light: '#9BB6FF', dark: '#1B4ED8' },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['Syne', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 50px -32px rgba(18, 25, 43, 0.55)',
      },
    },
  },
}
