import { Suspense } from 'react';
import { Await, createFileRoute } from '@tanstack/react-router';
import { useLocale } from '../locale';

function delayChunk(index: number, ms: number) {
  return new Promise<{ index: number; delayMs: number; resolvedAt: string }>((resolve) => {
    setTimeout(() => {
      resolve({ index, delayMs: ms, resolvedAt: new Date().toISOString() });
    }, ms);
  });
}

export const Route = createFileRoute('/streaming')({
  loader: () => ({
    shellAt: new Date().toISOString(),
    stage1: delayChunk(1, 300),
    stage2: delayChunk(2, 900),
    stage3: delayChunk(3, 1500),
  }),
  component: StreamingPage,
});

function StreamingPage() {
  const { t } = useLocale();
  const data = Route.useLoaderData();
  const stages = [
    { promise: data.stage1, index: 1, ms: 300 },
    { promise: data.stage2, index: 2, ms: 900 },
    { promise: data.stage3, index: 3, ms: 1500 },
  ];

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <span className="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
          {t("Streaming SSR · React Suspense", "流式 SSR · React Suspense")}
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("Progressive HTML & Data Streaming", "渐进式 HTML 与数据流")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t("Shell flushed immediately at ", "页面壳立即发出，时间为 ")}<code className="font-mono text-xs">{data.shellAt}</code>{t(". Three deferred promises resolve independently at 300ms, 900ms, and 1500ms.", "。三个延迟任务分别在 300、900 和 1500 毫秒后完成。")}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {stages.map((s) => (
          <div key={s.index} className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="text-xs font-semibold text-[var(--ink)]">{t("Streamed Stage #", "流式阶段 #")}{s.index}</div>
            <Suspense
              fallback={
                <div className="mt-3 font-mono text-xs text-[var(--ink-muted)]">
                  {t("Streaming (~", "正在传输（约")}{s.ms}{t(" ms)...", " 毫秒）…")}
                </div>
              }
            >
              <Await promise={s.promise}>
                {(resolved) => (
                  <dl data-stage={resolved.index} className="mt-3 mb-0 space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">{t("Delay", "延迟")}</dt>
                      <dd className="m-0 text-[var(--ink)]">{resolved.delayMs} ms</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--ink-muted)]">{t("Resolved", "完成时间")}</dt>
                      <dd className="m-0 text-[var(--accent)]">{resolved.resolvedAt.slice(11, 23)}</dd>
                    </div>
                  </dl>
                )}
              </Await>
            </Suspense>
          </div>
        ))}
      </div>
    </div>
  );
}
