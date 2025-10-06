import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'background': '#FFFFFF',
        'foreground': '#111111', // A strong, deep black
        'muted-foreground': '#737373', // A soft gray for subtitles/UI
      },
      fontFamily: {
        // Inter is a clean, highly legible sans-serif for all UI and body text
        sans: ['var(--font-inter)', 'sans-serif'], 
        // Lora is an elegant serif for key headlines to add a touch of artistry
        serif: ['var(--font-lora)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config