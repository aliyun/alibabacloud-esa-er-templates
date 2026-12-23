import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { T } from "../i18n/LocaleProvider";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SSR · Server-Side Rendering",
};

interface SsrPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const INSPECTED_HEADERS = [
  "host",
  "user-agent",
  "accept-language",
  "accept-encoding",
  "x-forwarded-for",
  "x-forwarded-proto",
];

export default async function SsrPage({ searchParams }: SsrPageProps) {
  const [reqHeaders, resolvedParams] = await Promise.all([
    headers(),
    searchParams,
  ]);

  const renderedAt = new Date().toISOString();
  const requestId = crypto.randomUUID().slice(0, 8);
  const headerEntries = INSPECTED_HEADERS.map((name) => ({
    name,
    value: reqHeaders.get(name),
  }));

  const queryEntries = Object.entries(resolvedParams).map(([key, value]) => ({
    key,
    value: Array.isArray(value) ? value.join(", ") : (value ?? ""),
  }));

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-800">
            <T k="ssr.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            export const dynamic = &quot;force-dynamic&quot;
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="ssr.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="ssr.descPrefix" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            headers()
          </code>
          <T k="ssr.descMid" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            searchParams
          </code>
          <T k="ssr.descSuffix" />
        </p>
      </header>

      <section data-ssr-request-id={requestId} className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssr.card.renderedAt" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {renderedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssr.card.requestId" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">
            {requestId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssr.card.serverRuntime" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            Node {process.version}
          </div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssr.query.heading" />
          </h2>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <Link
              href="/ssr?env=preview&debug=1"
              className="rounded-xs border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--ink)]"
            >
              ?env=preview&amp;debug=1
            </Link>
            <Link
              href="/ssr?filter=active&page=2"
              className="rounded-xs border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink)] hover:border-[var(--ink)]"
            >
              ?filter=active&amp;page=2
            </Link>
            <Link
              href="/ssr"
              className="rounded-xs border border-[var(--border)] px-2.5 py-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <T k="ssr.query.reset" />
            </Link>
          </div>
        </div>

        <div className="mt-4 rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs">
          {queryEntries.length === 0 ? (
            <span className="text-[var(--ink-muted)]">
              <T k="ssr.query.empty" />
            </span>
          ) : (
            <dl className="grid gap-2 sm:grid-cols-2">
              {queryEntries.map((entry) => (
                <div key={entry.key} className="flex gap-2">
                  <dt className="text-[var(--ink-muted)]">{entry.key}:</dt>
                  <dd className="m-0 font-semibold text-[var(--ink)]">{entry.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssr.headers.heading" />
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {headerEntries.map((header) => (
            <div
              key={header.name}
              className="grid gap-1 px-5 py-3 sm:grid-cols-12 sm:gap-4"
            >
              <div className="font-mono text-xs font-medium text-[var(--ink-muted)] sm:col-span-3">
                {header.name}
              </div>
              <div className="break-all font-mono text-xs text-[var(--ink)] sm:col-span-9">
                {header.value ?? <T k="ssr.headers.notPresent" />}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
