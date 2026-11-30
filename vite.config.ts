import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tugas6: resolve(__dirname, 'tugas-paw-6/index.html'),
        tugas7: resolve(__dirname, 'tugas-paw-7/index.html'),
        tugas8: resolve(__dirname, 'tugas-paw-8/index.html'),
      },
    },
  },
});