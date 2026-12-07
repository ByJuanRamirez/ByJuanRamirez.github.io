// SGP: app React con SSR. El cliente va a dist-sgp/client y el bundle SSR a dist-sgp/server.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: import.meta.dirname,
  base: '/',
  plugins: [react()],
  build: {
    outDir: '../dist-sgp/client',
    emptyOutDir: true,
    assetsDir: 'sgp-assets',
  },
});
