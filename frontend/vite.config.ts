import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true,
        suppressWarnings: true,
      },
      workbox:
        mode === 'production'
          ? {
              globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
              maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            }
          : {
              globPatterns: [],
            },
      manifest: {
        name: 'CogniGuard - Offline Cognitive Screening',
        short_name: 'CogniGuard',
        description:
          '100% offline Alzheimer’s risk prediction and MMSE cognitive screening PWA.',
        start_url: '/',
        display: 'standalone',
        theme_color: '#030712',
        background_color: '#030712',
        icons: [
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  server: {
    host: true,
    allowedHosts: true,
  },
}));
