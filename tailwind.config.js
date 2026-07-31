import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#111827',
        surface2: '#1F2937',
        primary: '#00BFFF',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        muted: '#9CA3AF',
        bg: '#0B0B0B',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(0, 191, 255, 0.12)',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
