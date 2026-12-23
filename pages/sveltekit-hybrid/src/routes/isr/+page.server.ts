import { randomUUID } from 'node:crypto';
import type { PageServerLoad } from './$types';

export const config = {
  isr: {
    expiration: 10,
    swr: 60,
    tags: ['isr-demo'],
  },
};

export const load: PageServerLoad = ({ setHeaders }) => {
  // Override SvelteKit's default `private, no-store` on `/__data.json` so both
  // `/isr` HTML and `/isr/__data.json` are co-cached and co-invalidated.
  setHeaders({
    'cache-control': 'public, max-age=0, s-maxage=10, stale-while-revalidate=60',
  });

  return {
    generatedAt: new Date().toISOString(),
    generationId: randomUUID().slice(0, 8),
    ttlSeconds: 10,
    swrSeconds: 60,
    tag: 'isr-demo',
  };
};
