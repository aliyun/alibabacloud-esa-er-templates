import { createAsync, query } from '@solidjs/router';
import { Show, Suspense } from 'solid-js';
import { useLocale } from '../locale';

const loadStage = query(async (index: number, ms: number) => {
  'use server';
  await new Promise((r) => setTimeout(r, ms));
  return { index, ms, resolvedAt: new Date().toISOString() };
}, 'stream-stage');

function StageCard(props: { index: number; ms: number }) {
  const { t } = useLocale();
  const res = createAsync(() => loadStage(props.index, props.ms));
  return (
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-xs font-semibold text-[var(--ink)]">
        {t(`Streamed Stage #${props.index}`, `流式阶段 #${props.index}`)}
      </div>
      <Suspense fallback={<div class="mt-3 font-mono text-xs text-[var(--ink-muted)]">{t(`Streaming (~${props.ms} ms)...`, `流式传输中（约 ${props.ms} ms）...`)}</div>}>
        <Show when={res()}>
          {(data) => (
            <dl data-stage={data().index} class="mt-3 mb-0 space-y-1.5 font-mono text-xs">
              <div class="flex justify-between">
                <dt class="text-[var(--ink-muted)]">{t('Delay', '模拟耗时')}</dt>
                <dd class="m-0 text-[var(--ink)]">{data().ms} ms</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-[var(--ink-muted)]">{t('Resolved', '完成时间')}</dt>
                <dd class="m-0 text-[var(--accent)]">{data().resolvedAt.slice(11, 23)}</dd>
              </div>
            </dl>
          )}
        </Show>
      </Suspense>
    </div>
  );
}

export default function StreamingPage() {
  const { t } = useLocale();
  const shellAt = new Date().toISOString();
  return (
    <div class="space-y-8">
      <header class="border-t-2 border-[var(--ink)] pt-5">
        <span class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
          {t('Streaming SSR · Solid Suspense', '流式 SSR · Solid Suspense')}
        </span>
        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('Progressive HTML & Resource Streaming', '渐进式 HTML 与异步资源流式渲染')}
        </h1>
        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('Shell rendered at ', '首屏外壳渲染于 ')}
          <code class="font-mono text-xs">{shellAt}</code>
          {t('. Three independent server resources resolve at 300ms, 900ms, and 1500ms.', '，三个独立异步服务端资源分别在 300ms、900ms 与 1500ms 后渐进式返回。')}
        </p>
      </header>
      <div class="grid gap-4 sm:grid-cols-3">
        <StageCard index={1} ms={300} />
        <StageCard index={2} ms={900} />
        <StageCard index={3} ms={1500} />
      </div>
    </div>
  );
}
