import { useEffect, type ReactNode } from 'react';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { SiteHeader } from '../components/SiteHeader';
import { LocaleProvider, useLocale } from '../locale';
import appCss from '../styles/app.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ESA TanStack Start Hybrid Rendering Template' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  component: RootLayout,
});

function RootLayout() {
  return <LocaleProvider><RootLayoutContent /></LocaleProvider>;
}

function RootLayoutContent() {
  const { t } = useLocale();
  return (
    <RootDocument>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
          <Outlet />
        </main>
        <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="m-0">{t('ESA TanStack Start Hybrid Rendering Template · Alibaba Cloud ESA Pages', 'ESA TanStack Start 混合渲染示例 · 阿里云 ESA Pages')}</p>
            <p className="m-0 font-mono">TanStack Start · Nitro 3 · React 19 · Vite 8</p>
          </div>
        </footer>
      </div>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const { locale, t } = useLocale();
  const title = t('ESA TanStack Start Hybrid Rendering Template', 'ESA TanStack Start 混合渲染示例');
  useEffect(() => { document.title = title; }, [title]);

  return (
    <html lang={locale === 'zh' ? 'zh-CN' : 'en'}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
