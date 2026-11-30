import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tugas6: resolve(__dirname, 'tugas-paw-6/index.html'),
      },
    },
  },
});