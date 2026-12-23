import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // threeui's renderer imports three under the name it was authored against
  resolve: { alias: [{ find: /^three128$/, replacement: 'three' }] },
  build: { target: 'es2020', cssCodeSplit: true },
})
