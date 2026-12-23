import { createAsync, query } from '@solidjs/router';
import { Show } from 'solid-js';
import { ElapsedClock } from '../components/ElapsedClock';
import { IsrHeadersInspector } from '../components/IsrHeadersInspector';
import { useLocale } from '../locale';

const getIsrSnapshot = query(async () => {
  'use server';
  return {
    generatedAt: new Date().toISOString(),
    generationId: crypto.randomUUID().slice(0, 8),
  };
}, 'isr-snapshot');

export default function IsrPage() {
  const { t } = useLocale();
  const data = createAsync(() => getIsrSnapshot());

  return (
    <Show when={data()}>
      {(snap) => (
        <div class="space-y-8">
          <header class="border-t-2 border-[var(--ink)] pt-5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                ISR · 10s TTL
              </span>
              <span class="font-mono text-xs text-[var(--ink-muted)]">
                routeRules: &#123; &apos;/isr&apos;: &#123; isr: 10 &#125; &#125; · Cache-Tag: isr-demo
              </span>
            </div>
            <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
              {t('Incremental Static Regeneration', '增量静态再生 (ISR)')}
            </h1>
            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t('This page is cached for 10 seconds using Nitro ', '通过 Nitro ')}
              <code class="font-mono text-xs">routeRules</code>
              {t(' with stale-while-revalidate background refresh.', ' 将页面缓存 10 秒，到期后先返回旧快照，同时在后台更新。')}
            </p>
          </header>

          <section
            class="grid gap-4 sm:grid-cols-3"
            data-isr-generated-at={snap().generatedAt}
            data-isr-generation-id={snap().generationId}
          >
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Cached Snapshot (UTC)', '缓存快照时间 (UTC)')}</div>
              <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{snap().generatedAt}</div>
            </div>
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Generation ID', '生成批次 ID')}</div>
              <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">{snap().generationId}</div>
            </div>
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Cache Policy', '缓存策略')}</div>
              <div class="mt-1.5 font-mono text-xs font-semibold text-[var(--ink)]">10s TTL · tag: isr-demo</div>
            </div>
          </section>

          <ElapsedClock generatedAt={snap().generatedAt} ttlSeconds={10} />
          <IsrHeadersInspector targetPath="/isr" />
        </div>
      )}
    </Show>
  );
}
