import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In development, requests to /api are forwarded to the Express server.
    // The browser thinks everything is the same site, so cookies just work.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
