import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Dark brown for headings/text accents
          dark: '#2E1A04',
          // Primary red for buttons/links
          blue: '#E41F26',
          // Warm beige for light surfaces/hero backgrounds
          light: '#F5EBDC'
        },
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827'
        },
        accent: {
          // Accent yellow
          yellow: '#FFC72C'
        }
      }
    }
  },
  plugins: []
}

export default config
