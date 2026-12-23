import { ElapsedClock } from '../components/ElapsedClock';
import { useLocale } from '../locale';

declare const __SSG_SNAPSHOT__: {
  builtAt: string;
  buildId: string;
  runtime: string;
};

export default function SsgPage() {
  const { t } = useLocale();
  const { builtAt, buildId, runtime } = __SSG_SNAPSHOT__;

  return (
    <div class="space-y-8">
      <header class="border-t-2 border-[var(--ink)] pt-5">
        <span class="rounded-xs border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700">
          {t('SSG · Build-Time Prerender', 'SSG · 构建期预渲染')}
        </span>
        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('Static Site Generation', '静态站点生成 (SSG)')}
        </h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t(
            'Prerendered statically at build time by Nitro and served from edge assets.',
            '构建期由 Nitro 静态预渲染，直接通过边缘静态资源托管返回。'
          )}
        </p>
      </header>

      <section class="grid gap-4 sm:grid-cols-3" data-ssg-build-id={buildId} data-ssg-built-at={builtAt}>
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Built At (UTC)', '构建时间 (UTC)')}</div>
          <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{builtAt}</div>
        </div>
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Build ID', '构建批次 ID')}</div>
          <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{buildId}</div>
        </div>
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Build Runtime', '构建运行时')}</div>
          <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{runtime}</div>
        </div>
      </section>

      <ElapsedClock generatedAt={builtAt} />
    </div>
  );
}
