import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The repository is the user site "Ajurahul.github.io", which is served from the domain root,
// so the base path is "/". If this is ever moved to a project repo (e.g. github.com/user/portfolio),
// build with: VITE_BASE=/portfolio/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
