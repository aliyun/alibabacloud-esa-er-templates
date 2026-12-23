import type { ReactNode } from 'react';
import '../src/app.css';
import { SiteHeader } from '../src/components/SiteHeader';
import { LocaleProvider, useLocale } from '../src/i18n/LocaleProvider';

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

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
          {children}
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
