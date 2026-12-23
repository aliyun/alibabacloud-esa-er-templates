import type { Metadata } from "next";
import { ElapsedClock } from "../components/ElapsedClock";
import { T } from "../i18n/LocaleProvider";
import type { MessageKey } from "../i18n/messages";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "SSG · Static Site Generation",
};

export default function SsgPage() {
  const generatedAt = new Date().toISOString();
  const buildId = `ssg-${generatedAt.slice(11, 19).replaceAll(":", "")}`;

  const buildFacts: Array<{
    fieldKey: MessageKey;
    value?: string;
    valueKey?: MessageKey;
    noteKey: MessageKey;
  }> = [
    {
      fieldKey: "ssg.fact.config.field",
      value: 'export const dynamic = "force-static"',
      noteKey: "ssg.fact.config.note",
    },
    {
      fieldKey: "ssg.fact.runtime.field",
      value: `Node ${process.version}`,
      noteKey: "ssg.fact.runtime.note",
    },
    {
      fieldKey: "ssg.fact.policy.field",
      valueKey: "ssg.fact.policy.value",
      noteKey: "ssg.fact.policy.note",
    },
  ];

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
            <T k="ssg.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            export const dynamic = &quot;force-static&quot;
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="ssg.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="ssg.descPrefix" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            next build
          </code>
          <T k="ssg.descSuffix" />
        </p>
      </header>

      <section data-ssg-build-id={buildId} className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssg.card.generatedAt" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {generatedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssg.card.snapshotToken" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {buildId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssg.card.buildRuntime" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            Node {process.version}
          </div>
        </div>
      </section>

      <ElapsedClock generatedAt={generatedAt} />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="ssg.meta.heading" />
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {buildFacts.map((item) => (
            <div
              key={item.fieldKey}
              className="grid gap-2 px-5 py-3.5 sm:grid-cols-12 sm:items-center"
            >
              <div className="text-xs font-semibold text-[var(--ink)] sm:col-span-3">
                <T k={item.fieldKey} />
              </div>
              <div className="font-mono text-xs text-[var(--accent)] sm:col-span-4">
                {item.valueKey ? <T k={item.valueKey} /> : item.value}
              </div>
              <div className="text-xs text-[var(--ink-secondary)] sm:col-span-5">
                <T k={item.noteKey} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
