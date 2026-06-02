import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono:  ['var(--font-mono)', 'Courier New', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      colors: {
        emerald: {
          bg:   '#060f0d',
          dark: '#0a1a15',
          mid:  '#0f2a1e',
          card: '#0d2018',
        },
        gold: {
          DEFAULT: '#c9a961',
          dim:     'rgba(201,169,97,0.15)',
          mid:     'rgba(201,169,97,0.40)',
        },
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.18' },
          '50%':       { opacity: '0.85' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        breathe:   'breathe 2.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease both',
        'slide-in':'slideIn 0.6s ease both',
      },
    },
  },
  plugins: [],
}

export default config
