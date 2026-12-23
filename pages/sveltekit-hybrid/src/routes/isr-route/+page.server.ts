import { randomUUID } from 'node:crypto';
import type { PageServerLoad } from './$types';

// No `export const config = { isr }` here — caching for `/isr-route` is declared
// centrally in `vite.config.ts` via `adapter: esa({ isr: { routes: ... } })`.
export const load: PageServerLoad = ({ isDataRequest, setHeaders }) => {
  // Opt this public snapshot out of SvelteKit's private data default.
  // The adapter rule supplies the shared TTL and tags for both HTML and data.
  if (isDataRequest) {
    setHeaders({ 'cache-control': 'public, max-age=0' });
  }

  return {
    generatedAt: new Date().toISOString(),
    generationId: randomUUID().slice(0, 8),
    ttlSeconds: 10,
    swrSeconds: 60,
    tag: 'isr-route-demo',
  };
};
