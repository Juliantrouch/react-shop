import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({ // Einstellungen für Tests
  plugins: [react()],
  test: {
    environment: 'jsdom', // Browser simulieren
    globals: true, // it/expect überall nutzbar
    setupFiles: './setupTests.js', // Vor jedem Test laden
  }
});