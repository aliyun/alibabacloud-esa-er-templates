import Link from "next/link";
import { QuickApiProbe } from "./components/QuickApiProbe";
import { T } from "./i18n/LocaleProvider";
import type { MessageKey } from "./i18n/messages";

export const dynamic = "force-static";

const ROUTES: Array<{
  path: string;
  modeKey: MessageKey;
  badgeClass: string;
  directive: string;
  summaryKey: MessageKey;
}> = [
  {
    path: "/ssg",
    modeKey: "home.route.ssg.mode",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    directive: 'dynamic = "force-static"',
    summaryKey: "home.route.ssg.summary",
  },
  {
    path: "/isr",
    modeKey: "home.route.isr.mode",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    directive: "revalidate = 10",
    summaryKey: "home.route.isr.summary",
  },
  {
    path: "/ssr",
    modeKey: "home.route.ssr.mode",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
    directive: 'dynamic = "force-dynamic"',
    summaryKey: "home.route.ssr.summary",
  },
  {
    path: "/streaming",
    modeKey: "home.route.streaming.mode",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    directive: "React <Suspense>",
    summaryKey: "home.route.streaming.summary",
  },
  {
    path: "/image",
    modeKey: "home.route.image.mode",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    directive: "next/image (/_next/image)",
    summaryKey: "home.route.image.summary",
  },
  {
    path: "/api-demo",
    modeKey: "home.route.api.mode",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
    directive: "app/api/*/route.ts",
    summaryKey: "home.route.api.summary",
  },
  {
    path: "/actions",
    modeKey: "home.route.actions.mode",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    directive: '"use server" + cookies()',
    summaryKey: "home.route.actions.summary",
  },
];

export default function HomePage() {
  const builtAt = new Date().toISOString();

  return (
    <div className="space-y-10">
      <section className="border-t-2 border-[var(--ink)] pt-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
          <span>
            <T k="home.kicker.platform" />
          </span>
          <span aria-hidden>/</span>
          <span>
            <T k="home.kicker.reference" />
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          <T k="home.title" />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="home.description" />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
          <span>
            <T k="home.meta.indexMode" />
          </span>
          <span>
            <T k="home.meta.builtUtc" vars={{ builtAt }} />
          </span>
          <span>
            <T k="home.meta.framework" />
          </span>
        </div>
      </section>

      <section aria-labelledby="matrix-heading">
        <div className="mb-3 flex items-baseline justify-between">
          <h2
            id="matrix-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            <T k="home.matrix.heading" />
          </h2>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            <T k="home.matrix.count" vars={{ count: ROUTES.length }} />
          </span>
        </div>

        <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <th className="px-4 py-3">
                    <T k="home.matrix.col.route" />
                  </th>
                  <th className="px-4 py-3">
                    <T k="home.matrix.col.mode" />
                  </th>
                  <th className="px-4 py-3">
                    <T k="home.matrix.col.config" />
                  </th>
                  <th className="px-4 py-3">
                    <T k="home.matrix.col.behavior" />
                  </th>
                  <th className="px-4 py-3 text-right">
                    <T k="home.matrix.col.inspect" />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {ROUTES.map((route) => (
                  <tr
                    key={route.path}
                    className="transition-colors hover:bg-[var(--bg)]"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                      {route.path}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}
                      >
                        <T k={route.modeKey} />
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {route.directive}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      <T k={route.summaryKey} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link
                        href={route.path}
                        className="font-mono text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
                      >
                        <T k="home.matrix.open" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <QuickApiProbe />
    </div>
  );
}
