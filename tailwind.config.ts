import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',

  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',

      // Warm white — the paper
      paper: {
        DEFAULT: '#F5F4EF',
        warm: '#FAFAF7',
        cool: '#ECEBE5',
      },

      // Soft black — the ink
      ink: {
        DEFAULT: '#111110',
        soft: '#1C1C1A',
        muted: '#6B6A65',
        light: '#AEADA8',
        rule: '#D8D7D2',
        faint: '#EDECEA',
      },

      // Per-project accent override via CSS var
      accent: {
        DEFAULT: 'var(--accent, #111110)',
      },
    },

    fontFamily: {
      display: ['var(--font-display)', 'Georgia', 'serif'],
      body: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
      mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
    },

    // Editorial type scale — generous sizes, tight tracking at large sizes
    fontSize: {
      '2xs': ['0.625rem',  { lineHeight: '1rem',     letterSpacing: '0.08em'  }], // 10px — labels
      'xs':  ['0.75rem',   { lineHeight: '1.25rem',   letterSpacing: '0.05em'  }], // 12px — captions
      'sm':  ['0.875rem',  { lineHeight: '1.5rem',    letterSpacing: '0.02em'  }], // 14px — nav
      'base':['1rem',      { lineHeight: '1.75rem',   letterSpacing: '0.01em'  }], // 16px — body
      'lg':  ['1.125rem',  { lineHeight: '1.875rem',  letterSpacing: '0'       }], // 18px
      'xl':  ['1.375rem',  { lineHeight: '2rem',      letterSpacing: '-0.01em' }], // 22px — standfirst
      '2xl': ['1.75rem',   { lineHeight: '2.25rem',   letterSpacing: '-0.02em' }], // 28px
      '3xl': ['2.25rem',   { lineHeight: '2.75rem',   letterSpacing: '-0.025em'}], // 36px
      '4xl': ['3rem',      { lineHeight: '3.5rem',    letterSpacing: '-0.03em' }], // 48px
      '5xl': ['4rem',      { lineHeight: '4.375rem',  letterSpacing: '-0.035em'}], // 64px
      '6xl': ['5.5rem',    { lineHeight: '5.875rem',  letterSpacing: '-0.04em' }], // 88px
      '7xl': ['7.5rem',    { lineHeight: '1',         letterSpacing: '-0.045em'}], // 120px — poster
    },

    maxWidth: {
      none: 'none',
      container: '1440px',
      content: '1200px',
      reading: '720px',
      narrow: '480px',
      full: '100%',
      min: 'min-content',
      max: 'max-content',
      fit: 'fit-content',
    },

    extend: {
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },

  plugins: [
    typography({
      target: 'modern',
    }),
  ],
} satisfies Config;
