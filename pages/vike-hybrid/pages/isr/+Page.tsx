import { useData } from 'vike-react/useData';
import { ElapsedClock } from '../../src/components/ElapsedClock';
import { IsrHeadersInspector } from '../../src/components/IsrHeadersInspector';
import { useLocale } from '../../src/i18n/LocaleProvider';
import type { Data } from './+data';

const CODE_SNIPPET = `// src/entry-server.ts
const headers = new Headers(httpResponse.headers);
if (pathname === '/isr' || pathname === '/isr/index.pageContext.json') {
  headers.set('CDN-Cache-Control', 'public, max-age=10, stale-while-revalidate=60');
  headers.set('Cache-Control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=60');
  headers.set('Cache-Tag', 'isr-demo');
}`;

export default function Page() {
  const data = useData<Data>();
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
        data-isr-generated-at={data.generatedAt}
        data-isr-generation-id={data.generationId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.cachedSnapshot')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {data.generatedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.generationId')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {data.generationId}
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
        generatedAt={data.generatedAt}
        headingKey="isr.windowTitle"
        elapsedLabelKey="isr.elapsedAge"
        stateLabelKey="isr.cacheState"
        ttlSeconds={data.ttlSeconds}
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
