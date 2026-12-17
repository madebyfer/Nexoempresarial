import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { sitio } from './src/data/sitio'

// En GitHub Pages la web vive en una subcarpeta (/Nexoempresarial/); en desarrollo, en la raíz
const publicada = new URL(sitio.url).pathname.replace(/\/?$/, '/')

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? publicada : '/',
  plugins: [react(), tailwindcss()],
}))
