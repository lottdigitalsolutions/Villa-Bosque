import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Duas páginas: a tela de escolha (/) e o site da Villa Bosque (/villa-bosque/).
export default defineConfig({
  plugins: [react()],
  build: {
    assetsDir: 'static', // "assets/" fica livre para as fotos em public/assets
    rollupOptions: {
      input: {
        escolha: resolve(import.meta.dirname, 'index.html'),
        villa: resolve(import.meta.dirname, 'villa-bosque/index.html'),
      },
    },
  },
});
