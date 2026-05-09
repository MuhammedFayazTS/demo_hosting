import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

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
  build: {
    // Output the React build directly into server/public
    // So Express can serve it via: app.use(express.static('public'))
    // No manual copy step needed after running: npm run build
    outDir: path.resolve(__dirname, '../server/public'),
    emptyOutDir: true, // Clear old build files before each new build
  },
});