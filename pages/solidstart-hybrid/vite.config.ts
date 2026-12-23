import { defineConfig } from 'vite';
import { solidStart } from '@solidjs/start/config';
import { nitro } from 'nitro/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Share one snapshot across Nitro prerendering and Solid's client-side navigation.
  define: {
    __SSG_SNAPSHOT__: JSON.stringify({
      builtAt: new Date().toISOString(),
      buildId: crypto.randomUUID().slice(0, 8),
      runtime: `Node ${process.version}`,
    }),
  },
  plugins: [
    tailwindcss(),
    solidStart(),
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
            'x-esa-template': 'solidstart-hybrid',
          },
        },
      },
      prerender: {
        routes: ['/ssg/'],
      },
    }),
  ],
});
