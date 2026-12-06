"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "../i18n/LocaleProvider";
import type { MessageKey } from "../i18n/messages";

const NAV_ITEMS: Array<{ href: string; labelKey: MessageKey }> = [
  { href: "/", labelKey: "nav.overview" },
  { href: "/ssg", labelKey: "nav.ssg" },
  { href: "/isr", labelKey: "nav.isr" },
  { href: "/ssr", labelKey: "nav.ssr" },
  { href: "/streaming", labelKey: "nav.streaming" },
  { href: "/image", labelKey: "nav.image" },
  { href: "/api-demo", labelKey: "nav.api" },
  { href: "/actions", labelKey: "nav.actions" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[var(--ink)] font-mono text-[11px] font-bold text-white">
              ESA
            </span>
            <span className="truncate">{t("header.brandTitle")}</span>
          </Link>
          <span className="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] md:inline-block">
            Next.js 16.4
          </span>
        </div>

        <div className="flex items-center gap-2.5 min-w-0">
          <nav
            aria-label={t("header.navAriaLabel")}
            className="flex items-center gap-1 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--ink)] text-white"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div
            role="group"
            aria-label={t("header.langSwitchAriaLabel")}
            className="inline-flex shrink-0 items-center rounded-sm border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded-xs px-2 py-0.5 transition-colors ${
                locale === "en"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("zh")}
              aria-pressed={locale === "zh"}
              className={`cursor-pointer rounded-xs px-2 py-0.5 transition-colors ${
                locale === "zh"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              中文
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
