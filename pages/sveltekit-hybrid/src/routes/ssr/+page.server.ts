import { randomUUID } from 'node:crypto';
import type { PageServerLoad } from './$types';

const INTERESTING_HEADERS = [
  'host',
  'user-agent',
  'accept',
  'accept-language',
  'x-forwarded-proto',
  'x-forwarded-host',
  'x-real-ip',
];

export const load: PageServerLoad = async (event) => {
  event.setHeaders({ 'cache-control': 'private, no-store' });

  const name = event.url.searchParams.get('name')?.trim() || '';
  const selectedHeaders = INTERESTING_HEADERS.map((key) => ({
    name: key,
    value: event.request.headers.get(key) ?? '(not present)',
  }));

  let clientAddress = 'unknown';
  try {
    clientAddress = event.getClientAddress();
  } catch {
    clientAddress = event.platform?.esa?.context?.clientAddress ?? '127.0.0.1';
  }

  return {
    renderedAt: new Date().toISOString(),
    requestId: randomUUID().slice(0, 12),
    name,
    url: event.url.href,
    clientAddress,
    nodeVersion: process.version,
    esaContext: {
      hostname: event.platform?.esa?.context?.hostname ?? event.url.host,
      protocol: event.platform?.esa?.context?.protocol ?? event.url.protocol.replace(':', ''),
      clientAddress: event.platform?.esa?.context?.clientAddress ?? clientAddress,
      traceId: event.platform?.esa?.context?.traceId ?? '(none)',
    },
    headers: selectedHeaders,
  };
};
