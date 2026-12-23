import type { Metadata } from "next";
import { ElapsedClock } from "../components/ElapsedClock";
import { T } from "../i18n/LocaleProvider";
import { IsrHeadersInspector } from "./IsrHeadersInspector";

export const revalidate = 10;

export const metadata: Metadata = {
  title: "ISR · Incremental Static Regeneration",
};

export default function IsrPage() {
  const generatedAt = new Date().toISOString();
  const generationId = crypto.randomUUID().slice(0, 8);

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
            <T k="isr.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            export const revalidate = 10
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="isr.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="isr.description" />
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        data-isr-generated-at={generatedAt}
        data-isr-generation-id={generationId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="isr.card.cachedSnapshot" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {generatedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="isr.card.generationId" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {generationId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            <T k="isr.card.revalidateInterval" />
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            <T k="isr.card.intervalValue" />
          </div>
        </div>
      </section>

      <ElapsedClock generatedAt={generatedAt} revalidateSeconds={10} />

      <IsrHeadersInspector />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          <T k="isr.verify.heading" />
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
          <li>
            <T k="isr.verify.step1Prefix" />
            <strong className="text-[var(--ink)]">
              <T k="isr.verify.step1Strong1" />
            </strong>
            <T k="isr.verify.step1Mid" />
            <strong className="text-[var(--ink)]">
              <T k="isr.verify.step1Strong2" />
            </strong>
            <T k="isr.verify.step1Suffix" />
          </li>
          <li>
            <T k="isr.verify.step2" />
          </li>
          <li>
            <T k="isr.verify.step3" />
          </li>
        </ol>
        <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
          <T k="isr.verify.notePrefix" />
          <code className="font-mono">next dev</code>
          <T k="isr.verify.noteMid" />
          <code className="font-mono">npm run build &amp;&amp; npm start</code>
          <T k="isr.verify.noteSuffix" />
        </p>
      </section>
    </div>
  );
}
