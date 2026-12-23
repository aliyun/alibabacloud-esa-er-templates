import { createSignal, For, Show } from 'solid-js';
import { useLocale } from '../locale';

const ROUTES = [
  {
    path: '/ssg',
    mode: 'SSG',
    modeZh: 'SSG',
    badgeClass: 'bg-stone-100 text-stone-700 border-stone-200',
    directive: 'nitro({ prerender: { routes: ["/ssg/"] } })',
    summary: 'Prerendered statically at build time into edge assets/.',
    summaryZh: '构建期由 Nitro 静态预渲染至边缘 assets/ 目录。',
  },
  {
    path: '/isr',
    mode: 'ISR',
    modeZh: 'ISR',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    directive: 'routeRules: { "/isr": { isr: 10 } }',
    summary: 'Nitro caches the page for 10 seconds with Cache-Tag: isr-demo.',
    summaryZh: 'Nitro 将页面缓存 10 秒，支持后台更新，并设置 Cache-Tag: isr-demo。',
  },
  {
    path: '/ssr',
    mode: 'SSR',
    modeZh: 'SSR',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    directive: '"use server" + createAsync',
    summary: 'Dynamic SSR on every request with live timestamp, Request ID, and headers.',
    summaryZh: '每次请求动态服务端渲染，展示实时时间戳、Request ID 与请求头。',
  },
  {
    path: '/streaming',
    mode: 'Streaming',
    modeZh: '流式渲染',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    directive: 'Solid <Suspense> + createAsync',
    summary: 'Streams out-of-order async server resources progressively.',
    summaryZh: '通过 Solid Suspense 分阶段流式输出异步服务端资源。',
  },
  {
    path: '/api-demo',
    mode: 'API Routes',
    modeZh: 'API 路由',
    badgeClass: 'bg-zinc-100 text-zinc-800 border-zinc-200',
    directive: 'src/routes/api/*.ts',
    summary: 'Interactive bench for GET /api/time and POST /api/echo with SHA-256 verification.',
    summaryZh: '交互测试 GET /api/time 与 POST /api/echo 及 SHA-256 摘要校验。',
  },
  {
    path: '/actions',
    mode: 'Server Fns',
    modeZh: '服务端函数',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    directive: '"use server" RPC + Cookie',
    summary: 'Server function mutations persisted into an HttpOnly cookie.',
    summaryZh: '通过 "use server" 服务端函数变更数据并持久化至 HttpOnly Cookie。',
  },
];

export default function HomePage() {
  const { t } = useLocale();
  const [probing, setProbing] = createSignal(false);
  const [output, setOutput] = createSignal<string | null>(null);
  const [latency, setLatency] = createSignal<number | null>(null);

  async function runProbe() {
    setProbing(true);
    const start = performance.now();
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const body = await res.json();
      setLatency(Math.round(performance.now() - start));
      setOutput(JSON.stringify({ status: res.status, template: res.headers.get('x-esa-template'), body }, null, 2));
    } catch (err) {
      setOutput(err instanceof Error ? err.message : t('Request failed', '请求失败'));
    } finally {
      setProbing(false);
    }
  }

  return (
    <div class="framework-home space-y-10">
      <section class="hero">
        <div class="hero-kicker">
          <span>ESA Pages</span>
          <span aria-hidden="true">/</span>
          <span>{t('Hybrid rendering', '混合渲染')}</span>
        </div>
        <h1>SolidStart</h1>
        <p>{t('See how Solid streams UI with Suspense and calls server functions from the browser.', '查看 Solid 如何用 Suspense 流式渲染界面，并从浏览器调用服务端函数。')}</p>
        <div class="hero-actions">
          <a href="#matrix-heading">
            {t('Explore routes', '浏览路由')} <span aria-hidden="true">↓</span>
          </a>
          <a href="/ssr">
            {t('Try SSR', '体验 SSR')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="matrix-heading">
        <div class="mb-3 flex items-baseline justify-between">
          <h2 id="matrix-heading" class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('Route Matrix', '路由能力矩阵')}
          </h2>
          <span class="font-mono text-xs text-[var(--ink-muted)]">
            {t(`${ROUTES.length} routes configured`, `共配置 ${ROUTES.length} 个路由`)}
          </span>
        </div>
        <div class="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <th class="px-4 py-3">{t('Route', '路由')}</th>
                  <th class="px-4 py-3">{t('Mode', '渲染模式')}</th>
                  <th class="px-4 py-3">{t('Configuration', '关键配置')}</th>
                  <th class="px-4 py-3">{t('Behavior', '说明')}</th>
                  <th class="px-4 py-3 text-right">{t('Inspect', '查看')}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border)]">
                <For each={ROUTES}>
                  {(route) => (
                    <tr class="transition-colors hover:bg-[var(--bg)]">
                      <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                        {route.path}
                      </td>
                      <td class="whitespace-nowrap px-4 py-3.5">
                        <span class={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}>
                          {t(route.mode, route.modeZh)}
                        </span>
                      </td>
                      <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                        {route.directive}
                      </td>
                      <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {t(route.summary, route.summaryZh)}
                      </td>
                      <td class="whitespace-nowrap px-4 py-3.5 text-right">
                        <a href={route.path} class="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline">
                          {t('Open →', '打开 →')}
                        </a>
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('Quick Origin API Probe', '回源 API 快速探测')}
            </h2>
            <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
              {t('Verify live SolidStart API endpoint execution against GET /api/time.', '向 GET /api/time 发起请求，验证 SolidStart 服务端接口执行。')}
            </p>
          </div>
          <div class="flex items-center gap-3">
            <Show when={latency() !== null}>
              <span class="font-mono text-xs text-[var(--ink-muted)]">{latency()} ms</span>
            </Show>
            <button
              type="button"
              disabled={probing()}
              onClick={() => void runProbe()}
              class="cursor-pointer rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {probing() ? t('Fetching...', '请求中...') : t('Fetch /api/time', '请求 /api/time')}
            </button>
          </div>
        </div>
        <Show when={output()}>
          <pre class="mt-4 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">
            {output()}
          </pre>
        </Show>
      </section>
    </div>
  );
}
