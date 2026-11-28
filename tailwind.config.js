const c = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: c('ink'),
        surface: c('surface'),
        raised: c('raised'),
        line: c('line'),
        fg: c('fg'),
        muted: c('muted'),
        accent: c('accent'),
        'accent-fg': c('accent-fg'),
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: { page: '72rem' },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.23, 1, 0.32, 1)' },
      transitionDuration: { DEFAULT: '160ms' },
    },
  },
  plugins: [],
}
