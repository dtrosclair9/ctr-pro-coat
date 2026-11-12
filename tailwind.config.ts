import type { Config } from 'tailwindcss'

// Palette + type: Codex art direction 2026-11-11 (research/codex/direction.json).
// Contrast notes: red #E12730 is 4.08:1 on ink -> never small text on dark (use red-text).
// On light, red text uses red-dark (5.85:1). White on red 4.63:1, on red-dark 6.55:1.
const config: Config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#111111', surface: '#202020', surface2: '#2B2B2B' },
        line: '#777777',
        muted: '#BDBDBD',
        red: { DEFAULT: '#E12730', dark: '#B71C25', text: '#F05A62' },
        silver: '#CBCBCB',
        paper: '#F2F2F2',
        coal: '#202020',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1248px' },
    },
  },
  plugins: [],
}

export default config
