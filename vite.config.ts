import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import cesium from 'vite-plugin-cesium'

// https://vite.dev/config/
export default defineConfig({
  base: '/Carbon-Digital-Twin/',
  plugins: [
    react(),
    tailwindcss(),
    cesium(),
  ],
})
