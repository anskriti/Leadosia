import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060F24',
          900: '#0A1B3D',
          800: '#0E234E',
          700: '#132C63',
          600: '#1A397F',
        },
        blue: {
          600: '#1E4FD8',
          500: '#2563EB',
          400: '#3E7BFF',
          300: '#6898FF',
          200: '#B0CAFF',
          100: '#EAF1FF',
          50: '#F5F8FF',
        },
        brand: {
          bg: '#FAFAF8',
          surface: '#F2F4F7',
          adminBg: '#F8FAFC',
          ink: '#0F1729',
          inkDark: '#111827',
          slate: '#64748B',
          border: '#E2E8F0',
          success: '#16A34A',
          successLight: '#DCFCE7',
          warning: '#F59E0B',
          error: '#DC2626',
          cyan: '#06B6D4',
          lavender: '#8B7CF6',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'brand-gradient': 'linear-gradient(135deg, #0A1B3D 0%, #1E4FD8 60%, #3E7BFF 100%)',
        'subtle-glow': 'radial-gradient(circle at 50% 50%, rgba(30, 79, 216, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
        'dark-glow': 'radial-gradient(circle at 50% 20%, rgba(62, 123, 255, 0.18) 0%, rgba(10, 27, 61, 0) 70%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-sora)', 'Sora', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft-sm': '0 1px 3px rgba(15, 23, 42, 0.05)',
        'soft-md': '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'soft-lg': '0 12px 32px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.05)',
        'glow-blue': '0 0 24px rgba(30, 79, 216, 0.35)',
        'glow-cyan': '0 0 24px rgba(6, 182, 212, 0.3)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
