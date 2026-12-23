import { createAsync, query, useSearchParams } from '@solidjs/router';
import { getRequestEvent } from 'solid-js/web';
import { For, Show } from 'solid-js';
import { useLocale } from '../locale';

const getSsrSnapshot = query(async (name: string) => {
  'use server';
  const event = getRequestEvent();
  const req = event?.request;
  return {
    renderedAt: new Date().toISOString(),
    requestId: crypto.randomUUID().slice(0, 8),
    runtime: `Node ${process.version}`,
    name,
    headers: [
      { k: 'host', v: req?.headers.get('host') || '(not present)' },
      { k: 'user-agent', v: req?.headers.get('user-agent') || '(not present)' },
      { k: 'x-forwarded-for', v: req?.headers.get('x-forwarded-for') || '(not present)' },
    ],
  };
}, 'ssr-snapshot');

export default function SsrPage() {
  const { t } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const name = () => (typeof searchParams.name === 'string' ? searchParams.name : '');
  const data = createAsync(() => getSsrSnapshot(name()));

  return (
    <Show when={data()}>
      {(snap) => (
        <div class="space-y-8">
          <header class="border-t-2 border-[var(--ink)] pt-5">
            <span class="rounded-xs border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-800">
              {t('SSR · Per-Request', 'SSR · 按请求实时渲染')}
            </span>
            <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
              {t('Dynamic Server-Side Rendering', '动态服务端渲染 (SSR)')}
            </h1>
            <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t(
                'Rendered dynamically on every request with live UTC timestamp, Request ID, and request headers.',
                '每次请求实时执行服务端渲染，返回最新 UTC 时间戳、Request ID 与入站请求头。'
              )}
            </p>
          </header>

          <section class="grid gap-4 sm:grid-cols-3" data-ssr-request-id={snap().requestId}>
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Rendered At (UTC)', '渲染时间 (UTC)')}</div>
              <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{snap().renderedAt}</div>
            </div>
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Request ID', '请求 ID')}</div>
              <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">{snap().requestId}</div>
            </div>
            <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
              <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{t('Server Runtime', '服务端运行时')}</div>
              <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{snap().runtime}</div>
            </div>
          </section>

          <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('Query Parameter Reflection (?name=...)', '查询参数回显 (?name=...)')}
            </h2>
            <div class="mt-3 flex flex-wrap items-center gap-2">
              <For each={['ESA', 'SolidStart', 'Nitro']}>
                {(preset) => (
                  <button
                    type="button"
                    onClick={() => setSearchParams({ name: preset })}
                    class="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs hover:border-[var(--ink)]"
                  >
                    ?name={preset}
                  </button>
                )}
              </For>
              <button
                type="button"
                onClick={() => setSearchParams({ name: undefined })}
                class="cursor-pointer rounded-sm border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)]"
              >
                {t('Reset', '重置')}
              </button>
            </div>
            <p class="mt-3 mb-0 font-mono text-xs text-[var(--ink)]">
              {snap().name
                ? t(`Server rendered greeting for: ${snap().name}`, `服务端动态渲染问候：${snap().name}`)
                : t('No ?name query parameter supplied.', '当前未传入 ?name 查询参数。')}
            </p>
          </section>

          <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)]">
            <div class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t('Incoming Request Headers', '入站请求头')}
            </div>
            <For each={snap().headers}>
              {(item) => (
                <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12">
                  <div class="font-mono text-xs text-[var(--ink-muted)] sm:col-span-3">{item.k}</div>
                  <div class="break-all font-mono text-xs text-[var(--ink)] sm:col-span-9">{item.v}</div>
                </div>
              )}
            </For>
          </section>
        </div>
      )}
    </Show>
  );
}
