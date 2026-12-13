import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2022',
    // The orbital scene stays in a deferred dynamic-import chunk.
    chunkSizeWarningLimit: 600,
  },
});
