import type { Metadata } from "next";
import { Suspense } from "react";
import { T } from "../i18n/LocaleProvider";
import type { MessageKey } from "../i18n/messages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Streaming · Progressive React Suspense",
};

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface StreamStageProps {
  stageIndex: number;
  stageNumber: string;
  delayMs: number;
  shellStartMs: number;
  boundaryLabel: string;
}

async function StreamedStage({
  stageIndex,
  stageNumber,
  delayMs,
  shellStartMs,
  boundaryLabel,
}: StreamStageProps) {
  await wait(delayMs);
  const completedAt = Date.now();
  const elapsed = completedAt - shellStartMs;

  const rows: Array<{ labelKey: MessageKey; value: string }> = [
    { labelKey: "streaming.row.boundary", value: boundaryLabel },
    { labelKey: "streaming.row.delay", value: `${delayMs} ms` },
    { labelKey: "streaming.row.runtime", value: `Node ${process.version}` },
  ];

  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2.5">
          <span data-stage={stageIndex} className="font-mono text-xs font-semibold text-emerald-700">
            {stageNumber}
          </span>
          <h2 className="text-sm font-semibold text-[var(--ink)]">
            <T k="streaming.stageTitle" vars={{ index: stageIndex }} />
          </h2>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-[var(--ink-muted)]">
            {new Date(completedAt).toISOString()}
          </span>
          <span className="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
            +{elapsed} ms
          </span>
        </div>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {rows.map((row) => (
          <div key={row.labelKey}>
            <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <T k={row.labelKey} />
            </dt>
            <dd className="mt-1 font-mono text-xs font-medium text-[var(--ink)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function StageSkeleton({
  stageNumber,
  stageIndex,
  expectedMs,
}: {
  stageNumber: string;
  stageIndex: number;
  expectedMs: number;
}) {
  return (
    <div className="rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-5">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {stageNumber}
          </span>
          <span className="text-sm font-medium text-[var(--ink-secondary)]">
            <T k="streaming.stageTitle" vars={{ index: stageIndex }} />
          </span>
        </div>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          <T k="streaming.stageLoading" vars={{ ms: expectedMs }} />
        </span>
      </div>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <div className="skeleton-bar h-8 rounded-xs" />
        <div className="skeleton-bar h-8 rounded-xs" />
        <div className="skeleton-bar h-8 rounded-xs" />
      </div>
    </div>
  );
}

export default function StreamingPage() {
  const shellStartMs = Date.now();
  const shellIso = new Date(shellStartMs).toISOString();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
            <T k="streaming.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            <T k="streaming.directive" />
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="streaming.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="streaming.descPrefix" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-xs">
            {shellIso}
          </code>
          <T k="streaming.descSuffix" />
        </p>
      </header>

      <div className="space-y-4">
        <Suspense
          fallback={
            <StageSkeleton
              stageNumber="01"
              stageIndex={1}
              expectedMs={300}
            />
          }
        >
          <StreamedStage
            stageNumber="01"
            stageIndex={1}
            delayMs={300}
            shellStartMs={shellStartMs}
            boundaryLabel="React <Suspense> #1"
          />
        </Suspense>

        <Suspense
          fallback={
            <StageSkeleton
              stageNumber="02"
              stageIndex={2}
              expectedMs={900}
            />
          }
        >
          <StreamedStage
            stageNumber="02"
            stageIndex={2}
            delayMs={900}
            shellStartMs={shellStartMs}
            boundaryLabel="React <Suspense> #2"
          />
        </Suspense>

        <Suspense
          fallback={
            <StageSkeleton
              stageNumber="03"
              stageIndex={3}
              expectedMs={1600}
            />
          }
        >
          <StreamedStage
            stageNumber="03"
            stageIndex={3}
            delayMs={1600}
            shellStartMs={shellStartMs}
            boundaryLabel="React <Suspense> #3"
          />
        </Suspense>
      </div>
    </div>
  );
}
