import { defineConfig } from 'vite';

// base './' lets the built game run from any static host sub-path (GitHub Pages, itch.io, Netlify, ...).
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
  worker: { format: 'es' },
});
