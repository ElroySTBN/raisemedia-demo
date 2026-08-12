import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // L'alias `@` est exigé par les composants shadcn et animata : leurs
    // imports sont écrits en `@/lib/utils`, `@/components/...`.
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: { port: 4400, strictPort: true },
})
