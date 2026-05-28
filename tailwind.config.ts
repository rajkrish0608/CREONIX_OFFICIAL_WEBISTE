import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        'depth-1': '#060608',
        'depth-2': '#0c0c0f',
        'depth-3': '#111116',
        'depth-4': '#1a1a22',
        'depth-5': '#242430',
        signal: '#e8ff47',
        'signal-dim': '#c8df30',
        plasma: '#7c3aed',
        aurora: '#00d9ff',
        ember: '#ff6b35',
        'ink-1': '#fafafa',
        'ink-2': '#a1a1aa',
        'ink-3': '#52525b',
        'ink-4': '#27272a',
      },
      fontFamily: {
        display: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'var(--font-geist-mono)', 'monospace'],
      },
      borderColor: {
        wire: 'rgba(255,255,255,0.06)',
        'wire-lit': 'rgba(255,255,255,0.12)',
        'wire-signal': 'rgba(232,255,71,0.25)',
      },
      boxShadow: {
        'glow-signal': '0 0 60px rgba(232,255,71,0.15), 0 0 120px rgba(232,255,71,0.08)',
        'glow-plasma': '0 0 60px rgba(124,58,237,0.2), 0 0 120px rgba(124,58,237,0.1)',
        'glow-aurora': '0 0 40px rgba(0,217,255,0.15)',
        'card-hover': '0 24px 48px rgba(0,0,0,0.5)',
      },
      animation: {
        'gradient-rotate': 'gradient-rotate 4s linear infinite',
        'signal-pulse': 'signal-pulse 2s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-breathe': 'glow-breathe 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-breathe': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
