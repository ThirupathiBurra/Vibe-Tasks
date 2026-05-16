/** @type {import('tailwindcss').Config} */
// ─── DESIGN TOKENS FROM STITCH MCP ──────────────────────────────────────────
// Project: Vibe Tasks Minimalist Manager (projects/9805077773508436716)
// Design System: Digital Zen  (assets/0673daa30be44bac8cab93881782243d)
// Extracted: 2026-05-15  |  colorMode: DARK  |  font: GEIST
// ─────────────────────────────────────────────────────────────────────────────
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Colors ─────────────────────────────────────────────────────────────
      colors: {
        zen: {
          // Base surfaces
          bg:           '#131313', // surface / background
          'bg-lowest':  '#0e0e0e', // surface-container-lowest
          canvas:       '#1c1b1b', // surface-container-low  (cards Level 1)
          card:         '#20201f', // surface-container
          'card-high':  '#2a2a2a', // surface-container-high
          'card-highest':'#353535',// surface-container-highest
          elevated:     '#393939', // surface-bright

          // Primary – Lavender accent (the "source of light")
          primary:      '#e6e6fa', // custom override
          'on-primary': '#2e2f3e',
          'primary-dim':'#c5c5d8', // primary-fixed-dim

          // Content
          text:         '#e5e2e1', // on-surface
          muted:        '#c7c5cc', // on-surface-variant

          // Borders
          border:       '#46464c', // outline-variant (subtle)
          'border-strong':'#919096',// outline (interactive)

          // Semantic
          error:        '#ffb4ab', // high-priority red
          'on-error':   '#690005',
        },
      },

      // ── Typography ─────────────────────────────────────────────────────────
      fontFamily: {
        sans:  ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        // Stitch headline-xl: 48px / weight 600 / tracking -0.04em
        'headline-xl': ['48px', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '600' }],
        // Stitch headline-lg: 32px / weight 500 / tracking -0.02em
        'headline-lg': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '500' }],
        // Stitch body-lg: 18px
        'body-lg':     ['18px', { lineHeight: '1.6' }],
        // Stitch body-md: 16px
        'body-md':     ['16px', { lineHeight: '1.6' }],
        // Stitch label-md: 14px / weight 500 / tracking 0.05em
        'label-md':    ['14px', { lineHeight: '1.4', letterSpacing: '0.05em', fontWeight: '500' }],
        // Stitch label-sm: 12px / weight 500 / tracking 0.02em
        'label-sm':    ['12px', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '500' }],
      },

      // ── Spacing (Stitch spacing scale × 2) ────────────────────────────────
      spacing: {
        'xs':  '4px',
        'sm':  '12px',
        'md':  '24px',
        'lg':  '48px',
        'xl':  '80px',
        'gutter': '24px',
        'margin': '64px',
      },

      // ── Border Radius ──────────────────────────────────────────────────────
      borderRadius: {
        'sm':  '4px',   // 0.25rem
        'md':  '8px',   // 0.5rem  (DEFAULT)
        'lg':  '12px',  // 0.75rem
        'xl':  '24px',  // 1.5rem  (Stitch xl – main glass panels)
        'pill':'9999px',
      },

      // ── Custom box-shadows for the "rim light" / glow system ───────────────
      boxShadow: {
        'glow-primary': '0 0 30px rgba(230, 230, 250, 0.15)',
        'glow-primary-sm': '0 0 15px rgba(230, 230, 250, 0.25)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5)',
        'avatar': '0 0 0 2px #e6e6fa, 0 0 20px rgba(230,230,250,0.4)',
      },

      // ── Backdrop blur ──────────────────────────────────────────────────────
      backdropBlur: {
        'card': '20px',  // Level 1 cards
        'modal': '40px', // Level 2 modals/popovers
        'sidebar': '60px',
      },

      // ── Keyframes for checkbox pulse ───────────────────────────────────────
      keyframes: {
        'zen-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(230,230,250,0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(230,230,250,0)' },
        },
      },
      animation: {
        'zen-pulse': 'zen-pulse 0.6s ease-out',
      },
    },
  },
  plugins: [],
}
