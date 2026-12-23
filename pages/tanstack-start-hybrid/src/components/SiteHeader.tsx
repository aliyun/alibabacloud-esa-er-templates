import { Link, useRouterState } from '@tanstack/react-router';
import { useLocale } from '../locale';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', zh: '概览' },
  { href: '/ssg', label: 'SSG', zh: 'SSG' },
  { href: '/isr', label: 'ISR', zh: 'ISR' },
  { href: '/ssr', label: 'SSR', zh: 'SSR' },
  { href: '/streaming', label: 'Streaming', zh: '流式渲染' },
  { href: '/api-demo', label: 'API', zh: 'API' },
  { href: '/actions', label: 'Server Fns', zh: '服务端函数' },
] as const;

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const pathname = useRouterState({
    select: (s) => s.location.pathname.replace(/\/$/, '') || '/',
  });

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex h-11 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
            >
              <span className="framework-logo" aria-hidden="true"></span>
              <span className="whitespace-nowrap">{t('TanStack Start Hybrid', 'TanStack Start 混合渲染')}</span>
            </Link>
            <span className="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--ink-muted)] sm:inline-block">
              TanStack Start · Nitro 3
            </span>
          </div>

          <div
            role="group"
            aria-label={t('Language', '语言')}
            className="inline-flex shrink-0 items-center rounded-sm border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
          >
            {(['en', 'zh'] as const).map((language) => (
              <button
                key={language}
                type="button"
                lang={language === 'zh' ? 'zh-CN' : 'en'}
                aria-pressed={locale === language}
                onClick={() => setLocale(language)}
                className={`cursor-pointer whitespace-nowrap rounded-xs px-2 py-0.5 font-medium transition-colors ${
                  locale === language
                    ? 'bg-[var(--ink)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {language === 'en' ? 'EN' : '中文'}
              </button>
            ))}
          </div>
        </div>

        <nav
          aria-label={t('Primary', '主导航')}
          className="flex flex-wrap items-center gap-1 border-t border-[var(--border)]/60 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`whitespace-nowrap rounded-sm px-2 py-1 text-xs font-medium no-underline transition-colors ${
                  active
                    ? 'bg-[var(--ink)] text-white'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {t(item.label, item.zh)}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
