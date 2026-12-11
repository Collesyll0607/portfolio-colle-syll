/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123B2A',
          secondary: '#236B4A',
          muted: '#EBF2EE',
          deep: '#0C281C',
        },
        canvas: '#F8F7F2',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#202820',
          secondary: '#4E5950',
          muted: '#737D75',
        },
        hairline: '#E6E8E1',
        dark: {
          canvas: '#0D1511',
          surface: '#131E18',
          border: '#213329',
          ink: '#F2F4EE',
          secondary: '#A9B5AC',
          muted: '#7E8D82',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(18, 59, 42, 0.04), 0 4px 16px -4px rgba(18, 59, 42, 0.05)',
        'card': '0 1px 3px rgba(18, 59, 42, 0.04), 0 12px 32px -12px rgba(18, 59, 42, 0.08)',
        'card-hover': '0 4px 12px rgba(18, 59, 42, 0.06), 0 20px 44px -16px rgba(18, 59, 42, 0.12)',
      },
    },
  },
  plugins: [],
};
