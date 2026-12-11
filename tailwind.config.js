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
          bright: '#16A36F',
          muted: '#EBF5F0',
          deep: '#09110D',
        },
        canvas: '#F8F7F2',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#181F1B',
          secondary: '#4E5952',
          muted: '#748078',
        },
        hairline: '#E6E8E1',
        dark: {
          canvas: '#090E0B',
          surface: '#111915',
          border: '#1E2D24',
          ink: '#F2F4EE',
          secondary: '#A6B3AA',
          muted: '#738278',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(18, 59, 42, 0.04), 0 4px 16px -4px rgba(18, 59, 42, 0.05)',
        'skill': '0 2px 8px -2px rgba(18, 59, 42, 0.06), 0 1px 2px rgba(18, 59, 42, 0.04)',
        'skill-hover': '0 12px 28px -8px rgba(18, 59, 42, 0.12), 0 2px 6px rgba(18, 59, 42, 0.05)',
        'bento': '0 1px 3px rgba(18, 59, 42, 0.04), 0 10px 30px -12px rgba(18, 59, 42, 0.07)',
      },
    },
  },
  plugins: [],
};
