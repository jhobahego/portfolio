/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Space Grotesk"',
          '"Plus Jakarta Sans"',
          'sans-serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'monospace',
        ],
      },
      colors: {
        cosmic: {
          950: '#060714',
          900: '#0b0e23',
          800: '#111634',
        },
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -14px, 0) rotate(1.5deg)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -9px, 0) rotate(-2deg)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-medium': 'floatMedium 4.5s ease-in-out infinite',
        'glow-pulse': 'glowPulse 5s ease-in-out infinite',
      },
      boxShadow: {
        'neon-purple': '0 0 40px -8px rgba(168, 85, 247, 0.55)',
        'neon-cyan': '0 0 40px -8px rgba(34, 211, 238, 0.45)',
      },
    },
  },
  plugins: [],
};
