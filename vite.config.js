import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is at the root of its address. A host that puts it in a folder
// (GitHub Pages) sets BASE_PATH, for example /DevGuild-Website/
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
