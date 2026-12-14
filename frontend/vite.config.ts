import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Mount path in production: nginx 'location /media-workflow/' proxies to this app.
// Without this base, the built index.html emits root-absolute /assets/... URLs that
// resolve against the site root and 404 -> a completely blank page.
export default defineConfig({
  base: '/media-workflow/',
  plugins: [react()],
  server: {
    proxy: {
      // Dev-only. The browser requests paths under the mount base;
      // strip it before forwarding so the backend sees its real routes.
      '/media-workflow/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/media-workflow/, ''),
      },
      '/media-workflow/health': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/media-workflow/, ''),
      },
      '/media-workflow/webhook': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/media-workflow/, ''),
      },
      '/media-workflow/socket.io': {
        target: 'http://localhost:3000',
        ws: true,
        rewrite: (path) => path.replace(/^\/media-workflow/, ''),
      },
    },
  },
})
