import { randomUUID } from 'node:crypto';
import type { PageContextServer } from 'vike/types';

const INTERESTING_HEADERS = [
  'host',
  'user-agent',
  'accept',
  'accept-language',
  'x-forwarded-proto',
  'x-forwarded-host',
  'x-real-ip',
];

export async function data(pageContext: PageContextServer) {
  const url = new URL(pageContext.urlOriginal, 'http://localhost');
  const name = (pageContext.urlParsed?.search?.name ?? url.searchParams.get('name') ?? '').trim();
  const rawHeaders = pageContext.headers ?? {};

  const headers = INTERESTING_HEADERS.map((key) => ({
    name: key,
    value: rawHeaders[key] ?? '(not present)',
  }));

  return {
    renderedAt: new Date().toISOString(),
    requestId: randomUUID().slice(0, 12),
    name,
    url: pageContext.urlOriginal,
    nodeVersion: process.version,
    host: rawHeaders.host ?? '(not present)',
    protocol: rawHeaders['x-forwarded-proto'] ?? '(not present)',
    clientAddress: rawHeaders['x-real-ip'] ?? '(not present)',
    headers,
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
