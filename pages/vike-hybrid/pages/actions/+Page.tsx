import { useState, type FormEvent } from 'react';
import { useData } from 'vike-react/useData';
import { useLocale } from '../../src/i18n/LocaleProvider';
import type { NoteEntry } from '../../src/notes';
import type { Data } from './+data';

export default function Page() {
  const initialData = useData<Data>();
  const { t } = useLocale();
  const [notes, setNotes] = useState<NoteEntry[]>(initialData.notes);
  const [author, setAuthor] = useState('ESA Engineer');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<
    | { kind: 'add'; id: string }
    | { kind: 'clear' }
    | { kind: 'error'; message: string }
    | null
  >(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: 'add', author, message }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        savedId?: string;
        notes?: NoteEntry[];
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setFeedback({ kind: 'error', message: json.error || 'Failed to save note.' });
      } else {
        setNotes(json.notes ?? []);
        setMessage('');
        setFeedback({ kind: 'add', id: json.savedId || '' });
      }
    } catch (err) {
      setFeedback({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Request failed',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleClear() {
    setSubmitting(true);
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: 'clear' }),
      });
      if (res.ok) {
        setNotes([]);
        setFeedback({ kind: 'clear' });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-800">
            {t('actions.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {t('actions.directive')}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('actions.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('actions.description')}
        </p>
        <p className="mt-4 border-l-2 border-[var(--accent)] pl-3 text-sm font-medium leading-relaxed text-[var(--ink)]">
          {t('actions.httpsNotice')}
        </p>
      </header>

      {feedback?.kind === 'error' && (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 font-mono text-xs text-red-700">
          {feedback.message}
        </div>
      )}
      {feedback?.kind === 'add' && (
        <div className="rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 font-mono text-xs text-emerald-800">
          {t('actions.savedBanner', { id: feedback.id })}
        </div>
      )}
      {feedback?.kind === 'clear' && (
        <div className="rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-amber-800">
          {t('actions.clearedBanner')}
        </div>
      )}

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-5">
          <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('actions.formHeading')}
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="note-author" className="block text-xs font-medium text-[var(--ink-secondary)]">
                {t('actions.authorLabel')}
              </label>
              <input
                id="note-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t('actions.authorPlaceholder')}
                className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="note-message" className="block text-xs font-medium text-[var(--ink-secondary)]">
                {t('actions.messageLabel')}
              </label>
              <textarea
                id="note-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('actions.messagePlaceholder')}
                className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {submitting ? t('actions.submitting') : t('actions.submitButton')}
            </button>
          </form>
        </div>

        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
            <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('actions.listHeading', { count: notes.length })}
            </h2>
            {notes.length > 0 && (
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleClear()}
                className="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                {t('actions.clearButton')}
              </button>
            )}
          </div>

          {notes.length === 0 ? (
            <p className="mt-4 mb-0 text-xs leading-relaxed text-[var(--ink-muted)]">
              {t('actions.empty')}
            </p>
          ) : (
            <ul className="mt-4 mb-0 list-none space-y-3 p-0">
              {notes.map((note) => (
                <li
                  key={note.id}
                  className="rounded-sm border border-[var(--border)] bg-[var(--bg)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    <span>
                      <strong className="text-[var(--ink)]">{note.author}</strong> · #{note.id}
                    </span>
                    <span>{note.createdAt}</span>
                  </div>
                  <p className="mt-1.5 mb-0 text-sm text-[var(--ink)]">{note.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
