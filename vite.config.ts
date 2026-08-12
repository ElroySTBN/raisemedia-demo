import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Le site est publié sur GitHub Pages, sous un sous-chemin au nom du dépôt.
  // Sans cette base, les fichiers seraient demandés à la racine du domaine et
  // la page arriverait blanche. `BASE_SITE` permet de repasser à la racine si
  // le site est un jour servi par un hébergeur qui n'impose pas de sous-chemin.
  base: process.env.BASE_SITE ?? '/raisemedia-demo/',

  resolve: {
    // L'alias `@` est exigé par les composants shadcn et animata : leurs
    // imports sont écrits en `@/lib/utils`, `@/components/...`.
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  server: { port: 4400, strictPort: true },
})
