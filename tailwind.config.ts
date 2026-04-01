import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        te: {
          bg:       '#0f0f0f',
          surface:  '#141414',
          hover:    '#1a1a1a',
          border:   '#262626',
          dim:      '#333333',
          muted:    '#666666',
          subtle:   '#999999',
          text:     '#e8e4dd',
          orange:   '#ff6600',
          'orange-dim': '#cc5200',
          green:    '#22c55e',
          red:      '#ef4444',
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
