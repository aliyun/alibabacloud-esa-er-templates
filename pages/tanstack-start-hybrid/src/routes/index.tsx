import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useLocale } from '../locale';

const ROUTES = [
  {
    path: '/ssg',
    mode: 'SSG',
    modeZh: 'SSG',
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-200',
    directive: 'nitro({ prerender: { routes: ["/ssg"] } })',
    summary: 'Prerendered statically at build time into edge assets/.',
    summaryZh: '构建时生成静态 HTML，由边缘提供。',
  },
  {
    path: '/isr',
    mode: 'ISR',
    modeZh: 'ISR',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    directive: 'routeRules: { "/isr": { isr: 10 } }',
    summary: 'Nitro caches the page for 10 seconds with Cache-Tag: isr-demo.',
    summaryZh: 'Nitro 将页面缓存 10 秒，并设置 isr-demo 标签。',
  },
  {
    path: '/ssr',
    mode: 'SSR',
    modeZh: 'SSR',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    directive: 'createServerFn({ method: "GET" })',
    summary: 'Rendered dynamically per request with live request headers and query reflection.',
    summaryZh: '按请求动态渲染，展示请求头并回显查询参数。',
  },
  {
    path: '/streaming',
    mode: 'Streaming',
    modeZh: '流式渲染',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    directive: 'React <Suspense> + <Await>',
    summary: 'Streams deferred server promises progressively without blocking TTFB.',
    summaryZh: '逐步传输延迟的服务端结果，不阻塞首字节。',
  },
  {
    path: '/api-demo',
    mode: 'API Routes',
    modeZh: 'API 路由',
    badgeClass: 'bg-zinc-100 text-zinc-800 border-zinc-200',
    directive: 'createFileRoute("/api/*") server.handlers',
    summary: 'Interactive bench for GET /api/time and POST /api/echo with SHA-256 verification.',
    summaryZh: '交互测试 GET /api/time 和 POST /api/echo，并验证 SHA-256 摘要。',
  },
  {
    path: '/actions',
    mode: 'Server Fns',
    modeZh: '服务端函数',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    directive: 'createServerFn({ method: "POST" }) + Cookie',
    summary: 'Type-safe RPC server mutations persisted in an HttpOnly cookie.',
    summaryZh: '执行类型安全的服务端 RPC 写操作，数据保存在 HttpOnly Cookie 中。',
  },
] as const;

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { t } = useLocale();
  const [probing, setProbing] = useState(false);
  const [probeOutput, setProbeOutput] = useState<string | null>(null);
  const [latency, setLatency] = useState<number | null>(null);

  async function runProbe() {
    setProbing(true);
    const start = performance.now();
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const body = await res.json();
      setLatency(Math.round(performance.now() - start));
      setProbeOutput(JSON.stringify({ status: res.status, template: res.headers.get('x-esa-template'), body }, null, 2));
    } catch (err) {
      setProbeOutput(err instanceof Error ? err.message : t('Request failed', '请求失败'));
    } finally {
      setProbing(false);
    }
  }

  return (
    <div className="framework-home space-y-10">
      <section className="hero">
        <div className="hero-kicker">
          <span>ESA Pages</span>
          <span aria-hidden="true">/</span>
          <span>{t('Hybrid rendering', '混合渲染')}</span>
        </div>
        <h1>TanStack Start</h1>
        <p>{t('Explore full-stack React, from prerendered routes to server functions and streaming.', '从预渲染路由到服务端函数与流式响应，体验全栈 React。')}</p>
        <div className="hero-actions">
          <a href="#matrix-heading">
            {t('Explore routes', '浏览路由')} <span aria-hidden="true">↓</span>
          </a>
          <Link to="/ssr">
            {t('Try SSR', '体验 SSR')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="matrix-heading">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 id="matrix-heading" className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t("Route Matrix", "路由一览")}
          </h2>
          <span className="font-mono text-xs text-[var(--ink-muted)]">{ROUTES.length}{t(" routes configured", " 条已配置路由")}</span>
        </div>
        <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <th className="px-4 py-3">{t("Route", "路由")}</th>
                  <th className="px-4 py-3">{t("Mode", "模式")}</th>
                  <th className="px-4 py-3">{t("Configuration", "配置")}</th>
                  <th className="px-4 py-3">{t("Behavior", "行为")}</th>
                  <th className="px-4 py-3 text-right">{t("Inspect", "查看")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {ROUTES.map((route) => (
                  <tr key={route.path} className="transition-colors hover:bg-[var(--bg)]">
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                      {route.path}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span className={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}>
                        {t(route.mode, route.modeZh)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {route.directive}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {t(route.summary, route.summaryZh)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link
                        to={route.path}
                        className="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                      >
                        {t("Open →", "打开 →")}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t("Quick Origin API Probe", "源站 API 快速探测")}
            </h2>
            <p className="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
              {t("Verify live TanStack Start server route execution against GET /api/time.", "调用 GET /api/time，验证 TanStack Start 服务端路由。")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {latency !== null && <span className="font-mono text-xs text-[var(--ink-muted)]">{latency} ms</span>}
            <button
              type="button"
              disabled={probing}
              onClick={() => void runProbe()}
              className="cursor-pointer rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {probing ? t('Fetching...', '正在请求…') : t('Fetch /api/time', '请求 /api/time')}
            </button>
          </div>
        </div>
        {probeOutput && (
          <pre className="mt-4 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">
            {probeOutput}
          </pre>
        )}
      </section>
    </div>
  );
}
