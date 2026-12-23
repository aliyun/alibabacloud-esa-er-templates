import type { PageContextServer } from 'vike/types';
import { parseNotesFromCookieHeader } from '../../src/notes';

export async function data(pageContext: PageContextServer) {
  const cookieHeader = pageContext.headers?.['cookie'] ?? null;
  return {
    notes: parseNotesFromCookieHeader(cookieHeader),
  };
}

export type Data = Awaited<ReturnType<typeof data>>;
