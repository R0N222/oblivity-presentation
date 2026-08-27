import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    watch: {
      ignored: ['**/dist/**', '**/dist-single/**', '**/export/**', '**/*.mp4', '**/*.mov']
    }
  }
});
