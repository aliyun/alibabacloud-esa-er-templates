export interface NoteEntry {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export const NOTES_COOKIE_NAME = 'esa_vike_notes';

export function parseNotesFromCookieHeader(cookieHeader: string | null | undefined): NoteEntry[] {
  if (!cookieHeader) return [];
  const pairs = cookieHeader.split(';');
  for (const part of pairs) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key !== NOTES_COOKIE_NAME) continue;
    const raw = part.slice(idx + 1).trim();
    try {
      const decoded = decodeURIComponent(raw);
      const parsed = JSON.parse(decoded);
      if (Array.isArray(parsed)) {
        return (parsed as NoteEntry[]).slice(0, 8);
      }
    } catch {
      return [];
    }
  }
  return [];
}

export function serializeNotesCookie(
  notes: NoteEntry[],
  options: { maxAge?: number; secure?: boolean } = {}
): string {
  const value = encodeURIComponent(JSON.stringify(notes.slice(0, 8)));
  const maxAge = options.maxAge ?? 60 * 60 * 24;
  const parts = [
    `${NOTES_COOKIE_NAME}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (options.secure) {
    parts.push('Secure');
  }
  return parts.join('; ');
}
