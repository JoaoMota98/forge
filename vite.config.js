import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  base: '/forge/',
  server: {
    watch: {
      usePolling: true, // Força o Vite a verificar o arquivo periodicamente
    },
  },
})
