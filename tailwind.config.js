/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './slides/**/*.md',
    './themes/**/*.css',
  ],
  // Disable preflight to avoid conflicts with Marp's default styles
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        magenta: {
          50: '#FEF2F4',
          100: '#FDE6EA',
          200: '#FBD0D9',
          300: '#F7A8B8',
          400: '#F17791',
          500: '#E73253',
          600: '#D42648',
          700: '#B21D3C',
          800: '#951B38',
          900: '#7E1A35',
          950: '#460A18',
        },
        orange: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#F59342',
          500: '#EB6100',
          600: '#D45500',
          700: '#B04500',
          800: '#8C3900',
          900: '#733000',
          950: '#421A00',
        },
        gold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#F9BD1E',
          500: '#F49E00',
          600: '#D88500',
          700: '#B46A00',
          800: '#925500',
          900: '#784500',
          950: '#452600',
        },
      },
      fontFamily: {
        ja: ['Noto Sans JP', 'sans-serif'],
        en: ['Arial', 'Helvetica Neue', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
