/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Google Sans Flex', 'Outfit', 'Plus Jakarta Sans', 'sans-serif'],
        sans: ['Google Sans Flex', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        m3: {
          primary: 'var(--m3-primary)',
          'on-primary': 'var(--m3-on-primary)',
          'primary-container': 'var(--m3-primary-container)',
          'on-primary-container': 'var(--m3-on-primary-container)',
          secondary: 'var(--m3-secondary)',
          'secondary-container': 'var(--m3-secondary-container)',
          tertiary: 'var(--m3-tertiary)',
          'tertiary-container': 'var(--m3-tertiary-container)',
          surface: 'var(--m3-surface)',
          'surface-low': 'var(--m3-surface-low)',
          'surface-container': 'var(--m3-surface-container)',
          'on-surface': 'var(--m3-on-surface)',
          'on-surface-muted': 'var(--m3-on-surface-muted)',
          outline: 'var(--m3-outline)',
        },
      },
      transitionTimingFunction: {
        'm3-spring': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
}
