import { createFileRoute } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { useLocale } from '../locale';

const getSsrSnapshot = createServerFn({ method: 'GET' })
  .validator((input: { name?: string }) => input)
  .handler(async ({ data }) => {
    const req = getRequest();
    const url = new URL(req.url);
    return {
      renderedAt: new Date().toISOString(),
      requestId: crypto.randomUUID().slice(0, 8),
      runtime: `Node ${process.version}`,
      url: url.href,
      name: data?.name || url.searchParams.get('name') || '',
      headers: {
        host: req.headers.get('host') || '(not present)',
        'user-agent': req.headers.get('user-agent') || '(not present)',
        'x-forwarded-for': req.headers.get('x-forwarded-for') || '(not present)',
      },
    };
  });

export const Route = createFileRoute('/ssr')({
  validateSearch: (search: Record<string, unknown>): { name?: string } => ({
    name: typeof search.name === 'string' ? search.name : undefined,
  }),
  loaderDeps: ({ search }) => ({ name: search.name }),
  loader: ({ deps }) => getSsrSnapshot({ data: { name: deps.name } }),
  component: SsrPage,
});

function SsrPage() {
  const { t } = useLocale();
  const data = Route.useLoaderData();
  const navigate = Route.useNavigate();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <span className="rounded-xs border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-medium text-teal-800">
          {t("SSR · Per-Request", "SSR · 按请求渲染")}
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("Dynamic Server-Side Rendering", "动态服务端渲染")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t("Executes on every request with live UTC timestamp, Request ID, query parameter reflection, and incoming HTTP headers.", "每次请求都会执行服务端渲染，并展示 UTC 时间、请求 ID、查询参数和传入的 HTTP 请求头。")}
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3" data-ssr-request-id={data.requestId}>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Rendered At (UTC)", "渲染时间（UTC）")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.renderedAt}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Request ID", "请求 ID")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">{data.requestId}</div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t("Server Runtime", "服务端运行时")}</div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.runtime}</div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t("Query Parameter Reflection (?name=...)", "查询参数回显（?name=...）")}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {['ESA', 'TanStack', 'Nitro'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => void navigate({ search: { name: preset } })}
              className="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs hover:border-[var(--ink)]"
            >
              ?name={preset}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void navigate({ search: { name: undefined } })}
            className="cursor-pointer rounded-sm border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)]"
          >
            {t("Reset", "重置")}
          </button>
        </div>
        <p className="mt-3 mb-0 font-mono text-xs text-[var(--ink)]">
          {data.name ? t(`Server rendered greeting for: ${data.name}`, `服务端问候：${data.name}`) : t('No ?name query parameter supplied.', '未提供 ?name 查询参数。')}
        </p>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)]">
        <div className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t("Incoming Request Headers", "传入的请求头")}
        </div>
        {Object.entries(data.headers).map(([k, v]) => (
          <div key={k} className="grid gap-1 px-5 py-2.5 sm:grid-cols-12">
            <div className="font-mono text-xs text-[var(--ink-muted)] sm:col-span-3">{k}</div>
            <div className="break-all font-mono text-xs text-[var(--ink)] sm:col-span-9">{v === '(not present)' ? t('(not present)', '（未提供）') : v}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
