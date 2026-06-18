import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}', './index.html'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        surface: '#111111',
        surface2: '#181818',
        foreground: '#F4F1EA',
        muted: '#A3A3A3',
        border: '#F4F1EA',
        accent: '#7CFF6B',
        danger: '#FF5C5C',
        warning: '#FFB020',
        success: '#7CFF6B'
      }
    }
  },
  plugins: []
} satisfies Config
