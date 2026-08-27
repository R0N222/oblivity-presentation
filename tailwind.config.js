/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FA142F',
          bright: '#FF334B',
          dark: '#B50B1D',
          subtle: 'rgba(250, 20, 47, 0.12)',
          glow: 'rgba(250, 20, 47, 0.35)',
        },
        dark: {
          canvas: '#0E1117',
          surface1: '#161922',
          surface2: '#1F2330',
          surfaceHover: '#282D3D',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(255, 255, 255, 0.18)',
        }
      },
      fontFamily: {
        display: ['Switzer', 'Geist', 'system-ui', '-apple-system', 'sans-serif'],
        title: ['Switzer', 'Geist', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono"', '"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'brand-glow': '0 0 35px -5px rgba(250, 20, 47, 0.35)',
        'brand-glow-lg': '0 0 60px -10px rgba(250, 20, 47, 0.45)',
        'glass-rim': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}
