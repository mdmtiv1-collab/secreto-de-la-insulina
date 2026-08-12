/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Renamed/mapped to eliminate any green tint completely
        verde: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#476072',
          600: '#3A506B', // Deep Sapphire Blue
          700: '#293B5F', // Slate Sapphire Navy
          800: '#1C2541', // Dark Royal Blue
          900: '#0B132B', // Midnight Navy Blue
          950: '#070C1E',
        },
        zafiro: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#476072',
          600: '#3A506B',
          700: '#293B5F',
          800: '#1C2541',
          900: '#0B132B',
          950: '#070C1E',
        },
        dourado: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#FFE49E', // Shimmer Gold
          400: '#FFD166', // Radiant Sun Gold
          500: '#E6AF2E', // Champagne Gold
          600: '#C28B1E', // Antique Bronze Gold
          700: '#A06E13',
          800: '#80540C',
          900: '#603B07',
        },
        creme: {
          50: '#F8FAFC', // Pure Ice Pearl
          100: '#F1F5F9', // Soft Slate White
          200: '#E2E8F0', // Pearl Mist
          300: '#CBD5E1',
          400: '#94A3B8',
        },
        ink: {
          DEFAULT: '#0F172A',
          soft: '#1E293B',
          muted: '#475569',
          faint: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        display: ['Cinzel', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        card: '0 8px 24px rgba(11, 19, 43, 0.12)',
        gold: '0 0 0 2px #E6AF2E, 0 10px 25px rgba(194, 139, 30, 0.28)',
        glow: '0 0 30px rgba(255, 209, 102, 0.35)',
      }
    },
  },
  plugins: [],
}
