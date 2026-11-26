import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' : le site fonctionne aussi bien sur un domaine perso
// que dans un sous-dossier (GitHub Pages).
export default defineConfig({
  plugins: [vue()],
  base: './',
})
