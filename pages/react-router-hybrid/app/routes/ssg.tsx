import { randomUUID } from 'node:crypto';
import { ElapsedClock } from '../components/ElapsedClock';
import { useLocale } from '../i18n/LocaleProvider';
import type { Route } from './+types/ssg';

export function meta() {
  return [{ title: 'SSG · ESA React Router Hybrid Rendering Template' }];
}

export function loader() {
  return {
    builtAt: new Date().toISOString(),
    buildId: randomUUID().slice(0, 8),
  };
}

export default function SsgPage({ loaderData }: Route.ComponentProps) {
  const { t } = useLocale();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700">
            {t('ssg.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            prerender: [&quot;/&quot;, &quot;/ssg&quot;]
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('ssg.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('ssg.description')}
        </p>
      </header>

      <section data-ssg-build-id={loaderData.buildId} className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssg.builtAt')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.builtAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssg.buildId')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.buildId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssg.cachePolicy')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {t('ssg.cachePolicyValue')}
          </div>
        </div>
      </section>

      <ElapsedClock
        generatedAt={loaderData.builtAt}
        headingKey="ssg.clockHeading"
        elapsedLabelKey="ssg.elapsedAge"
        stateLabelKey="ssg.stateLabel"
        staticStateKey="ssg.stateValue"
      />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t('ssg.verifyHeading')}
        </h2>
        <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('ssg.verifyBody')}
        </p>
      </section>
    </div>
  );
}
