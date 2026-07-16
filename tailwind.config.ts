import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        panel: 'rgba(0,0,0,0.55)',
        border: 'rgba(255,255,255,0.12)',
        borderStrong: 'rgba(255,255,255,0.5)',
        blue: '#3576F3',
        blue2: '#1C6EDA',
        purple: '#8b5cf6',
        teal: '#42C8D1',
        iconBg: '#0E0D0F',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
};

export default config;
