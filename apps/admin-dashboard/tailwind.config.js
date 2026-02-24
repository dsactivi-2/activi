/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        activi: {
          bg: '#0a0a0a',
          surface: '#141414',
          'surface-2': '#1c1c1c',
          border: '#2a2a2a',
          'border-hover': '#3a3a3a',
          text: '#e4e4e7',
          muted: '#71717a',
          dim: '#52525b',
          accent: '#f97316',
          'accent-hover': '#fb923c',
        },
      },
    },
  },
  plugins: [],
}
