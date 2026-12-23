import { createHash, randomUUID } from 'node:crypto';
import type { ActionFunctionArgs } from '@remix-run/node';

export async function action({ request }: ActionFunctionArgs) {
  if (request.method.toUpperCase() !== 'POST') {
    return Response.json({ error: 'Method Not Allowed' }, { status: 405 });
  }

  let rawMessage = '';
  try {
    const body = (await request.json()) as { message?: unknown };
    rawMessage = typeof body?.message === 'string' ? body.message : '';
  } catch {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const trimmed = rawMessage.trim();
  if (!trimmed) {
    return Response.json({ error: 'Field "message" is required' }, { status: 400 });
  }

  const bytes = Buffer.byteLength(trimmed, 'utf8');
  const sha256 = createHash('sha256').update(trimmed, 'utf8').digest('hex');

  return Response.json(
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
}
