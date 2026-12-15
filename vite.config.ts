import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  // Relative base works cleanly on GitHub Pages (/skyline-zero/), Vercel (/), and custom domains
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: false,
  },
});
