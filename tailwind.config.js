export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Vaporwave midnight — semantic tokens remapped from vinyl palette
        espresso:      '#060c18',   // deep midnight background
        mahogany:      '#0a1228',   // secondary surface
        groove:        '#020408',   // near-black
        cream:         '#ddeeff',   // cool off-white text
        parchment:     '#b8d4f0',   // lighter text
        amber:         '#00e5ff',   // neon cyan (primary accent)
        'amber-deep':  '#00bcd4',   // deeper aqua
        rust:          '#ff6eb4',   // neon pink
        ink:           '#0d1a36',   // deep navy
        // Extra vaporwave tokens
        'neon-mint':   '#7dcfb6',
        'void':        '#020408',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono:  ['DM Mono', 'Courier New', 'monospace'],
        sans:  ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        vinyl: 'clamp(4rem, 15vw, 12rem)',
        label: '0.625rem',
      },
      animation: {
        'spin-slow':    'spin 4s linear infinite',
        'spin-medium':  'spin 2s linear infinite',
        'fade-up':      'fadeUp 0.6s ease-out forwards',
        'needle-drop':  'needleDrop 1.2s ease-out forwards',
        'groove-pulse': 'groovePulse 2s ease-in-out infinite',
        'wave-slow':    'waveDrift 14s ease-in-out infinite',
        'wave-mid':     'waveDrift 10s ease-in-out infinite reverse',
        'wave-fast':    'waveDrift 7s ease-in-out infinite',
        'float':        'float 6s ease-in-out infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        needleDrop: {
          '0%':   { transform: 'rotate(-25deg)', opacity: '0' },
          '60%':  { transform: 'rotate(5deg)' },
          '80%':  { transform: 'rotate(-3deg)' },
          '100%': { transform: 'rotate(0deg)', opacity: '1' },
        },
        groovePulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
        waveDrift: {
          '0%':   { transform: 'translateX(0)' },
          '50%':  { transform: 'translateX(-4%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
