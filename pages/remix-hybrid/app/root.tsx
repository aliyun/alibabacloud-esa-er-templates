import type { LinksFunction } from '@remix-run/node';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from '@remix-run/react';
import type { ReactNode } from 'react';
import stylesheet from './app.css?url';
import { SiteHeader } from './components/SiteHeader';
import { LocaleProvider, useLocale } from './i18n/LocaleProvider';

export const links: LinksFunction = () => [{ rel: 'stylesheet', href: stylesheet }];

function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="m-0">{t('footer.left')}</p>
        <p className="m-0 font-mono">{t('footer.right')}</p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-screen flex-col">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
        <Outlet />
      </main>
      <Footer />
    </LocaleProvider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let heading = 'Unexpected Error';
  let detail = 'An unexpected error occurred.';

  if (isRouteErrorResponse(error)) {
    heading = `${error.status} ${error.statusText}`;
    detail = typeof error.data === 'string' ? error.data : detail;
  } else if (error instanceof Error) {
    detail = error.message;
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-xl font-semibold text-[var(--ink)]">{heading}</h1>
      <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">{detail}</p>
    </div>
  );
}
