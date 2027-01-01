import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel serves the site from "/" and proxies /api (see vercel.json), so API
  // calls are same-origin there. GitHub Pages keeps the sub-path and full API URL.
  base: process.env.VERCEL ? '/' : '/Racecore/',
  define: process.env.VERCEL ? { 'import.meta.env.VITE_API_URL': '""' } : {},
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (/react-router|react-dom|\/react\//.test(id)) {
              return 'react-vendor';
            }
          }
        },
      },
    },
  },
  test: {
    exclude: ['**/node_modules/**', 'server/**'],
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
})
