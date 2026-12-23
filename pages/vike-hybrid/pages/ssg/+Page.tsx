import { useData } from 'vike-react/useData';
import { ElapsedClock } from '../../src/components/ElapsedClock';
import { useLocale } from '../../src/i18n/LocaleProvider';
import type { Data } from './+data';

export default function Page() {
  const data = useData<Data>();
  const { t } = useLocale();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700">
            {t('ssg.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            pages/ssg/+config.ts · prerender: true
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('ssg.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('ssg.description')}
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        data-ssg-built-at={data.builtAt}
        data-ssg-build-id={data.buildId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssg.builtAt')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {data.builtAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssg.buildId')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {data.buildId}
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
        generatedAt={data.builtAt}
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
