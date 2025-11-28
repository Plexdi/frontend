import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm yellow accent
        primary: {
          DEFAULT: '#FBBF24', // Amber-400
          hover: '#F59E0B',   // Amber-500
          light: '#FEF3C7',   // Amber-100
        },
        // Background creams/stones
        paper: '#FAFAF9',     // Stone-50
        surface: '#FFFFFF',
        text: {
          main: '#44403C',    // Stone-700
          muted: '#78716C',   // Stone-500
        }
      },
      fontFamily: {
        // We will load Nunito via next/font in layout.tsx
        sans: ['var(--font-nunito)'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;