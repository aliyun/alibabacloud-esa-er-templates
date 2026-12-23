import { createFileRoute } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { ElapsedClock } from '../components/ElapsedClock';
import { useLocale } from '../locale';

const getBuildSnapshot = createServerFn({ method: 'GET' }).handler(async () => ({
  builtAt: new Date().toISOString(),
  buildId: crypto.randomUUID().slice(0, 8),
  runtime: `Node ${process.version}`,
}));

export const Route = createFileRoute('/ssg')({
  loader: () => getBuildSnapshot(),
  component: SsgPage,
});

function SsgPage() {
  const { t } = useLocale();
  const data = Route.useLoaderData();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700">
            {t("SSG · Build-Time Prerender", "SSG · 构建时预渲染")}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            nitro(&#123; prerender: &#123; routes: [&quot;/ssg&quot;] &#125; &#125;)
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("Static Site Generation", "静态站点生成")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t("Prerendered into static HTML during ", "在 ")}<code className="font-mono text-xs">vite build</code>{' '}
          {t("and served directly from edge assets without invoking the server runtime.", "期间生成静态 HTML，由边缘直接提供，无需调用服务端运行时。")}
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3" data-ssg-build-id={data.buildId} data-ssg-built-at={data.builtAt}>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Built At (UTC)", "构建时间（UTC）")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.builtAt}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Build ID", "构建 ID")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.buildId}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Build Runtime", "构建运行时")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.runtime}</div>
        </div>
      </section>

      <ElapsedClock generatedAt={data.builtAt} />
    </div>
  );
}
