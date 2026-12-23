import type { MetaFunction } from '@remix-run/node';
import { useState, type FormEvent } from 'react';
import { useLocale } from '../i18n/LocaleProvider';

export const meta: MetaFunction = () => [
  { title: 'API Routes · ESA Remix Vite Hybrid Rendering Template' },
];

export default function ApiDemoPage() {
  const { t } = useLocale();
  const [getLoading, setGetLoading] = useState(false);
  const [getResult, setGetResult] = useState<{ status: number; body: string } | null>(null);

  const [postMessage, setPostMessage] = useState('Hello from ESA Remix Vite API');
  const [postLoading, setPostLoading] = useState(false);
  const [postResult, setPostResult] = useState<{ status: number; body: string } | null>(null);

  async function callTime() {
    setGetLoading(true);
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const json = await res.json();
      setGetResult({ status: res.status, body: JSON.stringify(json, null, 2) });
    } catch (err) {
      setGetResult({ status: 0, body: err instanceof Error ? err.message : 'Request failed' });
    } finally {
      setGetLoading(false);
    }
  }

  async function callEcho(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPostLoading(true);
    try {
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: postMessage }),
      });
      const json = await res.json();
      setPostResult({ status: res.status, body: JSON.stringify(json, null, 2) });
    } catch (err) {
      setPostResult({ status: 0, body: err instanceof Error ? err.message : 'Request failed' });
    } finally {
      setPostLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
            {t('api.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            GET /api/time · POST /api/echo
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('api.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('api.description')}
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="m-0 font-mono text-sm font-semibold text-[var(--ink)]">
            {t('api.getHeading')}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t('api.getDesc')}
          </p>
          <button
            type="button"
            disabled={getLoading}
            onClick={() => void callTime()}
            className="mt-3 inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {getLoading ? t('common.loading') : t('api.getButton')}
          </button>

          {getResult && (
            <div className="mt-4 space-y-2">
              <div className="font-mono text-xs text-[var(--ink-muted)]">
                {t('api.responseStatus')}:{' '}
                <strong className="text-[var(--ink)]">{getResult.status}</strong>
              </div>
              <pre className="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)]">
                {getResult.body}
              </pre>
            </div>
          )}
        </div>

        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="m-0 font-mono text-sm font-semibold text-[var(--ink)]">
            {t('api.postHeading')}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t('api.postDesc')}
          </p>
          <form onSubmit={callEcho} className="mt-3 space-y-3">
            <div>
              <label htmlFor="echo-msg" className="block text-xs font-medium text-[var(--ink-secondary)]">
                {t('api.postLabel')}
              </label>
              <input
                id="echo-msg"
                type="text"
                value={postMessage}
                onChange={(e) => setPostMessage(e.target.value)}
                placeholder={t('api.postPlaceholder')}
                className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={postLoading}
              className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {postLoading ? t('common.loading') : t('api.postButton')}
            </button>
          </form>

          {postResult && (
            <div className="mt-4 space-y-2">
              <div className="font-mono text-xs text-[var(--ink-muted)]">
                {t('api.responseStatus')}:{' '}
                <strong className="text-[var(--ink)]">{postResult.status}</strong>
              </div>
              <pre className="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)]">
                {postResult.body}
              </pre>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
