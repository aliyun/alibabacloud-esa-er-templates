import { randomUUID } from 'node:crypto';
import {
  createCookie,
  data,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
  type MetaFunction,
} from '@remix-run/node';
import { useFetcher, useLoaderData } from '@remix-run/react';
import { useEffect, useRef } from 'react';
import { useLocale } from '../i18n/LocaleProvider';

export interface NoteEntry {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

const notesCookie = createCookie('esa_remix_notes', {
  path: '/',
  httpOnly: true,
  sameSite: 'lax',
  maxAge: 60 * 60 * 24,
});

async function readNotes(request: Request): Promise<NoteEntry[]> {
  const parsed = await notesCookie.parse(request.headers.get('Cookie'));
  return Array.isArray(parsed) ? (parsed as NoteEntry[]).slice(0, 8) : [];
}

export const meta: MetaFunction = () => [
  { title: 'Route Actions · ESA Remix Vite Hybrid Rendering Template' },
];

export async function loader({ request }: LoaderFunctionArgs) {
  return {
    notes: await readNotes(request),
  };
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = String(formData.get('intent') || 'add');
  const isHttps = new URL(request.url).protocol === 'https:';

  if (intent === 'clear') {
    return data(
      { ok: true as const, action: 'clear' as const },
      {
        headers: {
          'Set-Cookie': await notesCookie.serialize([], {
            maxAge: 0,
            secure: isHttps,
          }),
        },
      }
    );
  }

  const author =
    String(formData.get('author') || 'ESA Engineer').trim().slice(0, 40) || 'ESA Engineer';
  const message = String(formData.get('message') || '').trim().slice(0, 240);

  if (!message) {
    return data(
      { ok: false as const, error: 'Note message cannot be empty.' },
      { status: 400 }
    );
  }

  const existing = await readNotes(request);
  const entry: NoteEntry = {
    id: randomUUID().slice(0, 6),
    author,
    message,
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...existing].slice(0, 8);

  return data(
    { ok: true as const, action: 'add' as const, savedId: entry.id },
    {
      headers: {
        'Set-Cookie': await notesCookie.serialize(next, { secure: isHttps }),
      },
    }
  );
}

export default function ActionsPage() {
  const loaderData = useLoaderData<typeof loader>();
  const { t } = useLocale();
  const addFetcher = useFetcher<typeof action>();
  const clearFetcher = useFetcher<typeof action>();
  const formRef = useRef<HTMLFormElement | null>(null);

  const isSubmitting = addFetcher.state !== 'idle';

  useEffect(() => {
    if (addFetcher.state === 'idle' && addFetcher.data?.ok && addFetcher.data.action === 'add') {
      formRef.current?.reset();
    }
  }, [addFetcher.state, addFetcher.data]);

  const feedback =
    clearFetcher.data?.ok && clearFetcher.data.action === 'clear'
      ? { kind: 'clear' as const }
      : addFetcher.data?.ok && addFetcher.data.action === 'add'
        ? { kind: 'add' as const, id: addFetcher.data.savedId }
        : addFetcher.data && !addFetcher.data.ok
          ? { kind: 'error' as const, message: addFetcher.data.error }
          : null;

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
          <addFetcher.Form ref={formRef} method="post" className="mt-4 space-y-4">
            <input type="hidden" name="intent" value="add" />
            <div>
              <label
                htmlFor="note-author"
                className="block text-xs font-medium text-[var(--ink-secondary)]"
              >
                {t('actions.authorLabel')}
              </label>
              <input
                id="note-author"
                name="author"
                type="text"
                defaultValue="ESA Engineer"
                placeholder={t('actions.authorPlaceholder')}
                className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="note-message"
                className="block text-xs font-medium text-[var(--ink-secondary)]"
              >
                {t('actions.messageLabel')}
              </label>
              <textarea
                id="note-message"
                name="message"
                rows={3}
                required
                placeholder={t('actions.messagePlaceholder')}
                className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {isSubmitting ? t('actions.submitting') : t('actions.submitButton')}
            </button>
          </addFetcher.Form>
        </div>

        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
            <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('actions.listHeading', { count: loaderData.notes.length })}
            </h2>
            {loaderData.notes.length > 0 && (
              <clearFetcher.Form method="post">
                <input type="hidden" name="intent" value="clear" />
                <button
                  type="submit"
                  className="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  {t('actions.clearButton')}
                </button>
              </clearFetcher.Form>
            )}
          </div>

          {loaderData.notes.length === 0 ? (
            <p className="mt-4 mb-0 text-xs leading-relaxed text-[var(--ink-muted)]">
              {t('actions.empty')}
            </p>
          ) : (
            <ul className="mt-4 mb-0 list-none space-y-3 p-0">
              {loaderData.notes.map((note) => (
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
