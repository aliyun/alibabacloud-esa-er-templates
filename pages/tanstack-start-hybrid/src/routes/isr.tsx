import { createFileRoute } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { ElapsedClock } from '../components/ElapsedClock';
import { IsrHeadersInspector } from '../components/IsrHeadersInspector';
import { useLocale } from '../locale';

const getIsrSnapshot = createServerFn({ method: 'GET' }).handler(async () => {
  setResponseHeader('Cache-Tag', 'isr-demo');
  return {
    generatedAt: new Date().toISOString(),
    generationId: crypto.randomUUID().slice(0, 8),
  };
});

export const Route = createFileRoute('/isr')({
  loader: () => getIsrSnapshot(),
  component: IsrPage,
});

function IsrPage() {
  const { t } = useLocale();
  const data = Route.useLoaderData();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
            {t("ISR · 10s TTL", "ISR · 10 秒 TTL")}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            routeRules: &#123; &apos;/isr&apos;: &#123; isr: 10 &#125; &#125; · Cache-Tag: isr-demo
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("Incremental Static Regeneration", "增量静态再生成")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t(
            'Nitro routeRules keep each snapshot fresh for 10 seconds. The first request after expiry serves the old snapshot and starts regeneration. After it finishes, the next request gets a new Generation ID.',
            'Nitro 的 routeRules 将快照缓存 10 秒。到期后的首次请求返回旧快照，同时触发后台重新生成。生成完成后，下次请求会拿到新的生成 ID。',
          )}
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        data-isr-generated-at={data.generatedAt}
        data-isr-generation-id={data.generationId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Cached Snapshot (UTC)", "缓存快照（UTC）")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.generatedAt}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Generation ID", "生成 ID")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">{data.generationId}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Cache Policy", "缓存策略")}</div>
          <div className="mt-1.5 font-mono text-xs font-semibold text-[var(--ink)]">{t("10s TTL · tag: isr-demo", "10 秒 TTL · 标签 isr-demo")}</div>
        </div>
      </section>

      <ElapsedClock generatedAt={data.generatedAt} ttlSeconds={10} />
      <IsrHeadersInspector targetPath="/isr" />
    </div>
  );
}
