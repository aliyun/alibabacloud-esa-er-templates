import { MetaProvider, Title } from '@solidjs/meta';
import { Router, useLocation } from '@solidjs/router';
import { FileRoutes } from '@solidjs/start/router';
import { For, Suspense } from 'solid-js';
import { LocaleProvider, useLocale } from './locale';
import './app.css';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', zh: '概览' },
  { href: '/ssg', label: 'SSG', zh: 'SSG' },
  { href: '/isr', label: 'ISR', zh: 'ISR' },
  { href: '/ssr', label: 'SSR', zh: 'SSR' },
  { href: '/streaming', label: 'Streaming', zh: '流式渲染' },
  { href: '/api-demo', label: 'API', zh: 'API' },
  { href: '/actions', label: 'Server Fns', zh: '服务端函数' },
] as const;

function Shell(props: { children?: any }) {
  const location = useLocation();
  const { locale, setLocale, t } = useLocale();
  const currentPath = () => location.pathname.replace(/\/$/, '') || '/';

  return (
    <MetaProvider>
      <Title>{t('ESA SolidStart Hybrid Rendering Template', 'ESA SolidStart 混合渲染模板')}</Title>
      <div class="flex min-h-screen flex-col">
        <header class="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
          <div class="mx-auto max-w-5xl px-5 sm:px-8">
            <div class="flex h-11 items-center justify-between gap-4">
              <div class="flex min-w-0 items-center gap-2.5">
                <a
                  href="/"
                  class="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
                >
                  <span class="framework-logo" aria-hidden="true"></span>
                  <span class="whitespace-nowrap">{t('SolidStart Hybrid', 'SolidStart 混合渲染')}</span>
                </a>
                <span class="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--ink-muted)] sm:inline-block">
                  SolidStart 2 · Nitro 3
                </span>
              </div>

              <div
                role="group"
                aria-label={t('Language', '语言')}
                class="inline-flex shrink-0 items-center rounded-sm border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
              >
                <button
                  type="button"
                  aria-pressed={locale() === 'en'}
                  onClick={() => setLocale('en')}
                  class={`cursor-pointer rounded-xs px-2 py-0.5 font-medium transition-colors ${
                    locale() === 'en'
                      ? 'bg-[var(--ink)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  aria-pressed={locale() === 'zh'}
                  onClick={() => setLocale('zh')}
                  class={`cursor-pointer rounded-xs px-2 py-0.5 font-medium transition-colors ${
                    locale() === 'zh'
                      ? 'bg-[var(--ink)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  中文
                </button>
              </div>
            </div>

            <nav aria-label={t('Primary', '主导航')} class="flex flex-wrap items-center gap-1 border-t border-[var(--border)]/60 py-1.5">
              <For each={NAV_ITEMS}>
                {(item) => (
                  <a
                    href={item.href}
                    class={`whitespace-nowrap rounded-sm px-2 py-1 text-xs font-medium no-underline transition-colors ${
                      currentPath() === item.href
                        ? 'bg-[var(--ink)] text-white'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t(item.label, item.zh)}
                  </a>
                )}
              </For>
            </nav>
          </div>
        </header>

        <main class="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
          <Suspense>{props.children}</Suspense>
        </main>

        <footer class="border-t border-[var(--border)] bg-[var(--surface)]">
          <div class="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p class="m-0">
              {t(
                'ESA SolidStart Hybrid Rendering Template · Alibaba Cloud ESA Pages',
                'ESA SolidStart 混合渲染模板 · 阿里云 ESA Pages'
              )}
            </p>
            <p class="m-0 font-mono">SolidStart 2.2 · Solid 1.9 · Nitro 3 · Vite 8</p>
          </div>
        </footer>
      </div>
    </MetaProvider>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <Router root={(props) => <Shell>{props.children}</Shell>}>
        <FileRoutes />
      </Router>
    </LocaleProvider>
  );
}
