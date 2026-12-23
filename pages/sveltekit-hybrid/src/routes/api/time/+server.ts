import { randomUUID } from 'node:crypto';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
  return json(
    {
      timestamp: new Date().toISOString(),
      epochMs: Date.now(),
      requestId: randomUUID(),
      framework: 'sveltekit',
      runtime: `Node ${process.version}`,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
};
