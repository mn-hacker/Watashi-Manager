import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      // dashboard and monitoring are separate documents so each page starts
      // with a clean document (no live timers left behind by the other page)
      input: { main: 'index.html', monitoring: 'monitoring.html' },
    },
  },
})
