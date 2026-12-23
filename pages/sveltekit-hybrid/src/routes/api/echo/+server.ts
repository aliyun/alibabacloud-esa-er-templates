import { createHash, randomUUID } from 'node:crypto';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
  let rawMessage = '';
  try {
    const body = (await request.json()) as { message?: unknown };
    rawMessage = typeof body?.message === 'string' ? body.message : '';
  } catch {
    return json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const trimmed = rawMessage.trim();
  if (!trimmed) {
    return json({ error: 'Field "message" is required' }, { status: 400 });
  }

  const bytes = Buffer.byteLength(trimmed, 'utf8');
  const sha256 = createHash('sha256').update(trimmed, 'utf8').digest('hex');

  return json(
    {
      ok: true,
      requestId: randomUUID(),
      receivedAt: new Date().toISOString(),
      message: trimmed,
      bytes,
      sha256,
      runtime: `Node ${process.version}`,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
};
