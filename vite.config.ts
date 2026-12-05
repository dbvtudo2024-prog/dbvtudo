import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'icon.svg',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'sw-notifications.js'
      ],
      manifest: {
        id: '/',
        name: 'DBV Tudo - Desbravadores e Aventureiros',
        short_name: 'DBV Tudo',
        description: 'Plataforma completa para clubes de Desbravadores e Aventureiros com Bíblia, Especialidades, Classes e modo offline.',
        theme_color: '#1e40af',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        lang: 'pt-BR',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        globPatterns: ['index.html', 'assets/*.{js,css}'],
        globIgnores: ['**/assets/aistudio/**', '**/assets/especialidades_descontinuadas/**'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//, /version\.json/],
        importScripts: ['/sw-notifications.js'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              url.origin === self.location.origin &&
              /^\/(trunfos|libras|knots|knots3d|assets\/especialidades_descontinuadas)\//i.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'dbv-offline-images-v1',
              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 60 * 60 * 24 * 180
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: {
                maxEntries: 15,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 365
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/(qfpyjavbncijowjvznkg\.supabase\.co\/storage|mda\.wiki\.br|images\.unsplash\.com|img\.youtube\.com|i\.ytimg\.com)\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'dbv-offline-images-v1',
              expiration: {
                maxEntries: 1200,
                maxAgeSeconds: 60 * 60 * 24 * 90
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/qfpyjavbncijowjvznkg\.supabase\.co\/rest\/v1\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'dbv-supabase-rest-cache',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 250,
                maxAgeSeconds: 60 * 60 * 24 * 30
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\/api\/devocional-cpb.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'dbv-devocional-cpb-cache',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 400,
                maxAgeSeconds: 60 * 60 * 24 * 90
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: true,
        type: 'module'
      }
    }),
    {
      name: 'api-server-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url && req.url.startsWith('/api/live-exam')) {
            try {
              const { default: handler } = await import('./api/live-exam.ts');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
            return;
          }
          if (req.url && req.url.startsWith('/api/devocional-cpb')) {
            try {
              const { default: handler } = await import('./api/devocional-cpb.ts');
              await handler(req, res);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err?.message || 'Internal Server Error' }));
            }
            return;
          }
          next();
        });
      }
    }
  ],
  define: {
    __APP_VERSION__: JSON.stringify('3.2.7'),
    __APP_BUILD_TIME__: JSON.stringify(Date.now())
  },
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
});
