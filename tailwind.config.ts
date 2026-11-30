import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cream: '#F6F0E7', ink: '#382C2C', rose: '#B98783', muted: '#796B66' }, fontFamily: { display: ['Georgia', 'serif'], body: ['Arial', 'sans-serif'] } } }, plugins: [] };
export default config;
