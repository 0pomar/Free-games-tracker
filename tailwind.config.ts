import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080B14',
          secondary: '#0D1117',
          card: '#111827',
          elevated: '#1a2235',
        },
        accent: {
          cyan: '#00D9FF',
          purple: '#7B2FBE',
          green: '#00FF88',
          orange: '#FF6B35',
          red: '#FF3B5C',
        },
        border: {
          subtle: '#1E2A3A',
          DEFAULT: '#243044',
          bright: '#00D9FF33',
        },
        text: {
          primary: '#E8EDF5',
          secondary: '#8B9BB4',
          muted: '#4A5568',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,217,255,0.15), transparent)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(0,217,255,0.05) 100%)',
        'epic-gradient': 'linear-gradient(135deg, #2B1B6B 0%, #0D0A1A 100%)',
        'steam-gradient': 'linear-gradient(135deg, #1B3A6B 0%, #0A1625 100%)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scan-line': 'scan-line 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,217,255,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(0,217,255,0.5)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(0,217,255,0.1)',
        'glow-cyan': '0 0 30px rgba(0,217,255,0.3)',
        'glow-purple': '0 0 30px rgba(123,47,190,0.3)',
        'glow-green': '0 0 20px rgba(0,255,136,0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
