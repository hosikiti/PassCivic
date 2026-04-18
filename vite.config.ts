import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/PassCivic/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon-192.svg', 'icon-512.svg'],
      manifest: {
        name: 'PassCivic',
        short_name: 'PassCivic',
        description: 'Quiz hors ligne pour preparer l examen civique francais.',
        theme_color: '#003189',
        background_color: '#f5f7fa',
        display: 'standalone',
        start_url: '/PassCivic/',
        scope: '/PassCivic/',
        icons: [
          {
            src: '/PassCivic/icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any'
          },
          {
            src: '/PassCivic/icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,json,webmanifest}'],
        navigateFallback: '/PassCivic/index.html',
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages'
            }
          }
        ]
      }
    })
  ]
})
