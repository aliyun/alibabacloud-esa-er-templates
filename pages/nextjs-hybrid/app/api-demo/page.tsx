import type { Metadata } from "next";
import { ApiWorkbench } from "../components/ApiWorkbench";
import { T } from "../i18n/LocaleProvider";

export const metadata: Metadata = {
  title: "API · Route Handlers",
};

export default function ApiDemoPage() {
  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
            <T k="api.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            app/api/time/route.ts · app/api/echo/route.ts
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="api.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="api.description" />
        </p>
      </header>

      <ApiWorkbench />
    </div>
  );
}
