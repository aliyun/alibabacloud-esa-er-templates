import { createHash, randomUUID } from 'node:crypto';
import { renderPage } from 'vike/server';
import {
  parseNotesFromCookieHeader,
  serializeNotesCookie,
  type NoteEntry,
} from './notes.js';

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/api/time' && request.method === 'GET') {
      return Response.json(
        {
          timestamp: new Date().toISOString(),
          epochMs: Date.now(),
          requestId: randomUUID(),
          framework: 'vike',
          runtime: `Node ${process.version}`,
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (pathname === '/api/echo' && request.method === 'POST') {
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
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (pathname === '/api/notes' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as {
        intent?: string;
        author?: string;
        message?: string;
      };
      const isHttps = url.protocol === 'https:';
      if (body.intent === 'clear') {
        return Response.json(
          { ok: true, notes: [] },
          {
            headers: {
              'Cache-Control': 'no-store',
              'Set-Cookie': serializeNotesCookie([], { maxAge: 0, secure: isHttps }),
            },
          }
        );
      }
      const author = String(body.author || 'ESA Engineer').trim().slice(0, 40) || 'ESA Engineer';
      const message = String(body.message || '').trim().slice(0, 240);
      if (!message) {
        return Response.json({ ok: false, error: 'Note message cannot be empty.' }, { status: 400 });
      }
      const existing = parseNotesFromCookieHeader(request.headers.get('cookie'));
      const entry: NoteEntry = {
        id: randomUUID().slice(0, 6),
        author,
        message,
        createdAt: new Date().toISOString(),
      };
      const next = [entry, ...existing].slice(0, 8);
      return Response.json(
        { ok: true, savedId: entry.id, notes: next },
        {
          headers: {
            'Cache-Control': 'no-store',
            'Set-Cookie': serializeNotesCookie(next, { secure: isHttps }),
          },
        }
      );
    }

    const pageContext = await renderPage({
      urlOriginal: url.pathname + url.search,
      headersOriginal: request.headers,
    });

    const { httpResponse } = pageContext;
    if (!httpResponse) {
      return new Response('Not Found', { status: 404 });
    }

    const headers = new Headers(httpResponse.headers);
    if (pathname === '/isr' || pathname === '/isr/index.pageContext.json') {
      headers.set('CDN-Cache-Control', 'public, max-age=10, stale-while-revalidate=60');
      headers.set('Cache-Control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=60');
      headers.set('Cache-Tag', 'isr-demo');
    }

    if (pathname === '/streaming') {
      return new Response(httpResponse.getReadableWebStream(), {
        status: httpResponse.statusCode,
        headers,
      });
    }

    return new Response(httpResponse.body, {
      status: httpResponse.statusCode,
      headers,
    });
  },
};
