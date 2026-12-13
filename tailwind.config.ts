import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#080711', panel: '#121020', violet: '#9b5cff' },
    boxShadow: { glow: '0 0 35px rgba(155,92,255,.22)' } } },
  plugins: []
};
export default config;
