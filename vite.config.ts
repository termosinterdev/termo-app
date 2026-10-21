import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
    watch: {
      usePolling: true,
    },
    hmr: true,
  },
  preview: {
    port: 4173,
    host: '0.0.0.0',
    allowedHosts: [
      'termosinter.ind.br',
      'www.termosinter.ind.br'
    ]
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
