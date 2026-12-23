import { randomUUID } from 'node:crypto';
import { data, type HeadersFunction, type MetaFunction } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { ElapsedClock } from '../components/ElapsedClock';
import { IsrHeadersInspector } from '../components/IsrHeadersInspector';
import { useLocale } from '../i18n/LocaleProvider';

const REVALIDATE_SECONDS = 10;
const STALE_WINDOW_SECONDS = 60;
const CACHE_TAG = 'isr-demo';

const ISR_HEADERS = {
  'CDN-Cache-Control': `public, max-age=${REVALIDATE_SECONDS}, stale-while-revalidate=${STALE_WINDOW_SECONDS}`,
  'Cache-Control': `public, max-age=0, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=${STALE_WINDOW_SECONDS}`,
  'Cache-Tag': CACHE_TAG,
};

export const meta: MetaFunction = () => [
  { title: 'ISR · ESA Remix Vite Hybrid Rendering Template' },
];

export async function loader() {
  return data(
    {
      generatedAt: new Date().toISOString(),
      generationId: randomUUID().slice(0, 8),
      ttlSeconds: REVALIDATE_SECONDS,
      swrSeconds: STALE_WINDOW_SECONDS,
      tag: CACHE_TAG,
    },
    { headers: ISR_HEADERS }
  );
}

export const headers: HeadersFunction = ({ loaderHeaders }) => loaderHeaders;

const CODE_SNIPPET = `// app/routes/isr.tsx
export async function loader() {
  return data(payload, {
    headers: {
      "CDN-Cache-Control": "public, max-age=10, stale-while-revalidate=60",
      "Cache-Control": "public, max-age=0, s-maxage=10, stale-while-revalidate=60",
      "Cache-Tag": "isr-demo",
    },
  });
}

export const headers: HeadersFunction = ({ loaderHeaders }) => loaderHeaders;

// Single Fetch companion route co-cached & co-invalidated automatically:
// GET /isr      -> cached HTML
// GET /isr.data -> Single Fetch payload (co-invalidated on POST /__esa_revalidate)`;

export default function IsrPage() {
  const loaderData = useLoaderData<typeof loader>();
  const { t } = useLocale();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
            {t('isr.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            CDN-Cache-Control: public, max-age=10, stale-while-revalidate=60 · Cache-Tag: isr-demo
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('isr.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('isr.description')}
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        data-isr-generated-at={loaderData.generatedAt}
        data-isr-generation-id={loaderData.generationId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.cachedSnapshot')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.generatedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.generationId')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.generationId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.sharedCacheTtl')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {t('isr.sharedCacheTtlValue')}
          </div>
        </div>
      </section>

      <ElapsedClock
        generatedAt={loaderData.generatedAt}
        headingKey="isr.windowTitle"
        elapsedLabelKey="isr.elapsedAge"
        stateLabelKey="isr.cacheState"
        ttlSeconds={loaderData.ttlSeconds}
      />

      <IsrHeadersInspector />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t('isr.headersHeading')}
        </h2>
        <pre className="mt-3 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">
          {CODE_SNIPPET}
        </pre>
        <p className="mt-4 mb-0 text-xs leading-relaxed text-[var(--ink-muted)]">
          {t('isr.headersNote')}
        </p>
      </section>
    </div>
  );
}
