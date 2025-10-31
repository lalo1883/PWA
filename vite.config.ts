import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  // Base path para GitHub Pages
  // Si tu repositorio es github.com/usuario/repo, el base será '/repo/'
  // Para desarrollo local, usa '/'
  base: process.env.NODE_ENV === 'production' && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['Custom/*.png', 'profile.jpeg', 'browserconfig.xml'],
      manifest: {
        name: 'CV Landing Page Profesional',
        short_name: 'CV Landing',
        description: 'Una aplicación web profesional para mostrar tu CV',
        theme_color: '#3B82F6',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: process.env.NODE_ENV === 'production' && process.env.GITHUB_REPOSITORY
          ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
          : '/',
        start_url: process.env.NODE_ENV === 'production' && process.env.GITHUB_REPOSITORY
          ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
          : '/',
        icons: [
          {
            src: '/Custom/logo-16x16.png',
            sizes: '16x16',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-32x32.png',
            sizes: '32x32',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-64x64.png',
            sizes: '64x64',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-128x128.png',
            sizes: '128x128',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-256x256.png',
            sizes: '256x256',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-384x384.png',
            sizes: '384x384',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/Custom/logo-1024x1024.png',
            sizes: '1024x1024',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
