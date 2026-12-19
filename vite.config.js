import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures builds work seamlessly on GitHub Pages subpaths
// (e.g. https://<username>.github.io/<repo-name>/) as well as custom domains.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) return 'gsap';
          if (id.includes('node_modules/@phosphor-icons')) return 'icons';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'react-vendor';
          }
          if (id.includes('src/data/')) return 'trip-data';
          return undefined;
        },
      },
    },
  },
});
