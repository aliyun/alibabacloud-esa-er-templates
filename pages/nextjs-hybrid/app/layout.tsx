import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";
import { LocaleProvider, T } from "./i18n/LocaleProvider";

export const metadata: Metadata = {
  title: {
    default: "ESA Next.js Hybrid Rendering Template",
    template: "%s · ESA Next.js Hybrid Rendering Template",
  },
  description:
    "Reference template demonstrating SSG, ISR, SSR, React Streaming, Route Handlers, and Server Actions on Alibaba Cloud ESA Pages with Next.js 16.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <LocaleProvider>
          <SiteHeader />
          <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
            {children}
          </main>
          <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="m-0">
                <T k="footer.title" />
              </p>
              <p className="m-0 font-mono">
                <T k="footer.stack" />
              </p>
            </div>
          </footer>
        </LocaleProvider>
      </body>
    </html>
  );
}
