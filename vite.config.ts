import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Racecore/',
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
    setupFiles: './src/test/setup.js',
  },
})
