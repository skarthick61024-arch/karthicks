import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: (filePath: string) => {
        const normalized = filePath.replace(/\\/g, '/').toLowerCase()
        if (normalized.endsWith('.tmp') || normalized.includes('/~$')) return true
        if (!normalized.includes('/public/') && /\.(mp4|mov|mkv|avi)$/.test(normalized)) {
          return true
        }
        return false
      },
    },
  },
})
