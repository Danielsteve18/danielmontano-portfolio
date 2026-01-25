import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Nota: Este archivo es para entornos basados en Vite. 
// Para Next.js, la configuración principal de Tailwind v4 se maneja a través de PostCSS 
// (ya configurado en postcss.config.mjs) y el import en globals.css.
export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
})
