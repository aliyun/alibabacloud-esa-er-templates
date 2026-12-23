import { createHash } from 'node:crypto';
import type { APIEvent } from '@solidjs/start/server';

export async function POST({ request }: APIEvent) {
  const raw = await request.text();
  let body: unknown = raw;
  try {
    body = JSON.parse(raw);
  } catch {
    // keep text
  }
  const sha256 = createHash('sha256').update(raw, 'utf8').digest('hex');
  return Response.json(
    {
      ok: true,
      bytes: Buffer.byteLength(raw, 'utf8'),
      sha256,
      echo: body,
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'private, no-store, max-age=0',
      },
    }
  );
}
