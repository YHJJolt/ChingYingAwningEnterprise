import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#030d1f',
          900: '#0a1628',
          800: '#0f2040',
          700: '#1a3158',
          600: '#1e3a6e',
          500: '#2563eb',
          400: '#3b82f6',
        },
      },
    },
  },
  plugins: [],
}

export default config
