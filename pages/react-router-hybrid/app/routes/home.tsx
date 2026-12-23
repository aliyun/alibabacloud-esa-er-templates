import { useState } from 'react';
import { Link } from 'react-router';
import { useLocale } from '../i18n/LocaleProvider';
import type { MessageKey } from '../i18n/messages';
import type { Route } from './+types/home';

export function meta() {
  return [{ title: 'ESA React Router Hybrid Rendering Template' }];
}

export function loader() {
  return {
    builtAt: new Date().toISOString(),
  };
}

const ROUTES: Array<{
  path: string;
  modeKey: MessageKey;
  badgeClass: string;
  directive: string;
  summaryKey: MessageKey;
}> = [
  {
    path: '/ssg',
    modeKey: 'overview.route.ssg.mode',
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-200',
    directive: 'prerender: ["/", "/ssg"]',
    summaryKey: 'overview.route.ssg.summary',
  },
  {
    path: '/isr',
    modeKey: 'overview.route.isr.mode',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    directive: 'CDN-Cache-Control + Cache-Tag',
    summaryKey: 'overview.route.isr.summary',
  },
  {
    path: '/ssr',
    modeKey: 'overview.route.ssr.mode',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    directive: 'export async function loader()',
    summaryKey: 'overview.route.ssr.summary',
  },
  {
    path: '/streaming',
    modeKey: 'overview.route.streaming.mode',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    directive: 'Deferred Promises + <Suspense><Await>',
    summaryKey: 'overview.route.streaming.summary',
  },
  {
    path: '/api-demo',
    modeKey: 'overview.route.api.mode',
    badgeClass: 'bg-zinc-100 text-zinc-800 border-zinc-200',
    directive: 'Resource Routes (/api/time, /api/echo)',
    summaryKey: 'overview.route.api.summary',
  },
  {
    path: '/actions',
    modeKey: 'overview.route.actions.mode',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    directive: 'loader + action + createCookie',
    summaryKey: 'overview.route.actions.summary',
  },
];

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { t } = useLocale();
  const [probing, setProbing] = useState(false);
  const [probeOutput, setProbeOutput] = useState<string | null>(null);
  const [probeLatency, setProbeLatency] = useState<number | null>(null);

  async function runQuickProbe() {
    setProbing(true);
    const start = performance.now();
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const json = await res.json();
      setProbeLatency(Math.round(performance.now() - start));
      setProbeOutput(JSON.stringify({ status: res.status, body: json }, null, 2));
    } catch (err) {
      setProbeOutput(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setProbing(false);
    }
  }

  return (
    <div className="framework-home space-y-10">
      <section className="hero">
        <div className="hero-kicker">
          <span>{t('overview.eyebrowLeft')}</span>
          <span aria-hidden="true">/</span>
          <span>{t('overview.eyebrowRight')}</span>
        </div>
        <h1>
          {t('overview.title')}
        </h1>
        <p>
          {t('overview.description')}
        </p>
        <div className="hero-actions">
          <a href="#matrix-heading">
            {t('hero.routes')} <span aria-hidden="true">↓</span>
          </a>
          <Link to="/ssr">
            {t('hero.ssr')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="matrix-heading">
        <div className="mb-3 flex items-baseline justify-between">
          <h2
            id="matrix-heading"
            className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            {t('overview.matrixHeading')}
          </h2>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {t('overview.routesCount', { count: ROUTES.length })}
          </span>
        </div>

        <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <th className="px-4 py-3">{t('overview.colRoute')}</th>
                  <th className="px-4 py-3">{t('overview.colMode')}</th>
                  <th className="px-4 py-3">{t('overview.colConfig')}</th>
                  <th className="px-4 py-3">{t('overview.colBehavior')}</th>
                  <th className="px-4 py-3 text-right">{t('overview.colInspect')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {ROUTES.map((route) => (
                  <tr key={route.path} className="transition-colors hover:bg-[var(--bg)]">
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                      {route.path}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}
                      >
                        {t(route.modeKey)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {route.directive}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {t(route.summaryKey)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link
                        to={route.path}
                        className="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                      >
                        {t('common.open')}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="build-details">
          <span>{t('overview.metaIndexMode')}</span>
          <span>
            {t('overview.metaBuilt')} {loaderData.builtAt}
          </span>
          <span>{t('overview.metaFramework')}</span>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('overview.probeHeading')}
            </h2>
            <p className="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
              {t('overview.probeSubtitle')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {probeLatency !== null && (
              <span className="font-mono text-xs text-[var(--ink-muted)]">{probeLatency} ms</span>
            )}
            <button
              type="button"
              disabled={probing}
              onClick={() => void runQuickProbe()}
              className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {probing ? t('overview.probeRunning') : t('overview.probeButton')}
            </button>
          </div>
        </div>
        {probeOutput && (
          <pre className="mt-4 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">
            {probeOutput}
          </pre>
        )}
      </section>
    </div>
  );
}
