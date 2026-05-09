import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During development (npm run dev), all /api requests are proxied to Express
// This way you don't get CORS errors when developing locally
// In production, both server and client run on the same port (5000), so no proxy needed
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
