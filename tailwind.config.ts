import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 15px 40px rgba(15, 23, 42, 0.12)',
      },
      backdropBlur: {
        modal: '10px',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseSoft: {
          '0%,100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 0 rgba(59,130,246,0))' },
          '50%': { transform: 'scale(1.02)', filter: 'drop-shadow(0 0 10px rgba(59,130,246,0.35))' },
        },
        slideReveal: {
          '0%': { opacity: '0', transform: 'translateX(0)' },
          '100%': { opacity: '1', transform: 'translateX(0.5rem)' },
        },
      },
      animation: {
        pop: 'pop 240ms ease-out',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
        slideReveal: 'slideReveal 200ms ease forwards',
      },
    },
  },
  plugins: [],
} satisfies Config;
