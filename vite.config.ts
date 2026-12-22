import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/*.svg', 'icons/*.png', 'icon.svg'],
      manifest: {
        name: 'Coiffes de France',
        short_name: 'Coiffes de France',
        description: 'Catalogue patrimonial des coiffes et couvre-chefs de France.',
        lang: 'fr',
        start_url: '/',
        display: 'standalone',
        background_color: '#f5f1e8',
        theme_color: '#243b35',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}']
      }
    })
  ]
});
