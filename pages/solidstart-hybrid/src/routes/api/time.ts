import type { APIEvent } from '@solidjs/start/server';

export async function GET({ request }: APIEvent) {
  const url = new URL(request.url);
  return Response.json(
    {
      timestamp: new Date().toISOString(),
      unixMs: Date.now(),
      requestId: crypto.randomUUID().slice(0, 8),
      label: url.searchParams.get('label') || 'default',
      runtime: `Node ${process.version}`,
      framework: 'solidstart',
    },
    {
      headers: {
        'Cache-Control': 'private, no-store, max-age=0',
      },
    }
  );
}
