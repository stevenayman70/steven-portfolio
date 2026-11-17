import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        sans:  ['var(--font-inter)', 'sans-serif'],
        body:  ['var(--font-inter)', 'sans-serif'],
        mono:  ['var(--font-jetbrains-mono)', 'monospace'],
      },
      colors: {
        // Brand palette (Steven Tawfik brand identity v1). Ink and Paper do most of the work;
        // Signal is for one thing per screen (main button, links, the loop).
        signal: '#2A44E0',
        'signal-hover': '#2039C9',
        'signal-light': '#8C9BFF', // accent on Ink
        ink: '#0E0F1A',
        paper: '#F6F6F3',
        slate: '#3D3F4D',

        // Neutrals derived from Ink/Paper
        mist: '#EDEDE8',  // soft fills: badges, inputs
        stone: '#DCDCD5', // hairlines, dividers, quiet borders
      },
      fontSize: {
        '8xl': '6rem',
        '9xl': '8rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease both',
        'fade-in': 'fadeIn 0.3s ease both',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [
    typography,
  ],
};

export default config;
