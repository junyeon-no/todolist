/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#58a6ff',
          500: '#2f81f7',
          600: '#1f6feb',
        },
        accent: {
          500: '#1f6feb',
        },
        neutral: {
          950: '#0d1117',
          900: '#161b22',
          850: '#21262d',
          800: '#30363d',
          700: '#484f58',
          500: '#8b949e',
          300: '#c9d1d9',
          100: '#e6edf3',
        },
        success: {
          900: '#0f2419',
          500: '#3fb950',
        },
        error: {
          900: '#2d1416',
          500: '#f85149',
        },
        warning: {
          500: '#d29922',
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(48,54,61,0.2)',
      },
    },
  },
  plugins: [],
}
