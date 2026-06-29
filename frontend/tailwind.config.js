/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1A1A2E',
        ledger: '#16213E',
        paper: '#E8E0D0',
        ruling: '#2A2A4A',
        vermillion: '#C1440E',
        sap: '#4A7C59',
        'band-red': '#8B1A1A',
        'band-amber': '#B87333',
        'band-green': '#4A7C59',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '4px',
        btn: '6px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 320ms ease-out forwards',
        'fade-in': 'fadeIn 200ms ease-out forwards',
      },
    },
  },
  plugins: [],
}
