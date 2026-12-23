import { randomUUID } from 'node:crypto';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export interface NoteEntry {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

const COOKIE_NAME = 'esa_sk_notes';

function parseNotes(raw: string | undefined): NoteEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NoteEntry[]).slice(0, 8) : [];
  } catch {
    return [];
  }
}

export const load: PageServerLoad = async ({ cookies, setHeaders }) => {
  // The same URL renders different notes for each visitor, including the empty state.
  setHeaders({ 'cache-control': 'private, no-store' });

  return {
    notes: parseNotes(cookies.get(COOKIE_NAME)),
  };
};

export const actions: Actions = {
  add: async ({ request, cookies, url }) => {
    const formData = await request.formData();
    const author = String(formData.get('author') || 'ESA Engineer').trim().slice(0, 40) || 'ESA Engineer';
    const message = String(formData.get('message') || '').trim().slice(0, 240);

    if (!message) {
      return fail(400, { error: 'Note message cannot be empty.', author, message });
    }

    const existing = parseNotes(cookies.get(COOKIE_NAME));
    const entry: NoteEntry = {
      id: randomUUID().slice(0, 6),
      author,
      message,
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...existing].slice(0, 8);

    cookies.set(COOKIE_NAME, JSON.stringify(next), {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: url.protocol === 'https:',
      maxAge: 60 * 60 * 24,
    });

    return {
      ok: true,
      action: 'add' as const,
      savedId: entry.id,
    };
  },

  clear: async ({ cookies, url }) => {
    cookies.delete(COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: url.protocol === 'https:',
    });
    return {
      ok: true,
      action: 'clear' as const,
    };
  },
};
