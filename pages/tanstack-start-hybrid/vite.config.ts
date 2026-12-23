import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { nitro } from 'nitro/vite';
import viteReact from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart(),
    nitro({
      routeRules: {
        '/isr': {
          isr: 10,
          headers: {
            'Cache-Tag': 'isr-demo',
          },
        },
        '/api/**': {
          headers: {
            'x-esa-template': 'tanstack-start-hybrid',
          },
        },
      },
      prerender: {
        routes: ['/ssg'],
      },
    }),
    viteReact(),
  ],
});
