import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'node:fs';

// la voix par défaut (1re générée) est mise en cache pour le hors-ligne ; les autres à l'écoute
const ORDRE = ['afasy', 'minshawi', 'abdulbasit', 'maher', 'dossari', 'suwayd', 'l'];
const dispo: string[] = JSON.parse(fs.readFileSync('src/data/voix-dispo.json', 'utf8'));
const defaut = ORDRE.find(v => dispo.includes(v)) ?? 'l';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png', 'favicon.png'],
      manifest: {
        name: 'Iqra — lire le Coran',
        short_name: 'Iqra',
        description: 'Apprendre à lire le Coran couramment : lettres, mots, versets, tajwīd.',
        lang: 'fr',
        start_url: './',
        display: 'standalone',
        background_color: '#F7F5F0',
        theme_color: '#F7F5F0',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,png,svg}', `audio/${defaut}/*.mp3`, 'data/mots.json', 'data/sourates.json'],
        globIgnores: ['essai-voix/**'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          { urlPattern: /\/audio\/[a-z]+\/[0-9a-f]+-[a-z]+\.mp3$/, handler: 'CacheFirst', options: { cacheName: 'voix', expiration: { maxEntries: 2500 } } },
          { urlPattern: /\/data\/s\/\d+\.json$/, handler: 'StaleWhileRevalidate', options: { cacheName: 'sourates' } },
          {
            urlPattern: /^https:\/\/(audio\.qurancdn\.com|mirrors\.quranicaudio\.com|everyayah\.com)\//,
            handler: 'CacheFirst',
            options: { cacheName: 'recitations', expiration: { maxEntries: 4000 }, cacheableResponse: { statuses: [0, 200] }, rangeRequests: true },
          },
        ],
      },
    }),
  ],
});
