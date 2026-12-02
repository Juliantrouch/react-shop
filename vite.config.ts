import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({ // React-Plugin mit Compiler
    babel: {
      plugins: [['babel-plugin-react-compiler', { target: '19' }]], // React Compiler (Lektion 11)
    },
  })],
  server: { // Einstellungen für npm run dev
    proxy: {
      '/api': { // API-Anfragen ans Backend
        target: 'http://localhost:3000'
      },
      '/images': { // Bilder auch vom Backend
        target: 'http://localhost:3000'
      }
    }
  },
  build: { // Einstellungen für npm run build
    outDir: '../ecommerce-backend/dist' // Fertige Seite ins Backend legen
  }
})
