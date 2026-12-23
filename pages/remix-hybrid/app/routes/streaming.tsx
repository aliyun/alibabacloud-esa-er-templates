import type { MetaFunction } from '@remix-run/node';
import { Await, useLoaderData } from '@remix-run/react';
import { Suspense } from 'react';
import { useLocale } from '../i18n/LocaleProvider';

interface StreamStageResult {
  stageIndex: number;
  stageNumber: string;
  delayMs: number;
  completedAt: string;
  elapsedMs: number;
  runtime: string;
  boundary: string;
}

function makeStage(
  stageIndex: number,
  stageNumber: string,
  delayMs: number,
  shellStartMs: number
): Promise<StreamStageResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now = Date.now();
      resolve({
        stageIndex,
        stageNumber,
        delayMs,
        completedAt: new Date(now).toISOString(),
        elapsedMs: now - shellStartMs,
        runtime: `Node ${process.version}`,
        boundary: `React <Suspense> + <Await> #${stageIndex}`,
      });
    }, delayMs);
  });
}

export const meta: MetaFunction = () => [
  { title: 'Streaming · ESA Remix Vite Hybrid Rendering Template' },
];

export function loader() {
  const shellStartMs = Date.now();
  return {
    shellIso: new Date(shellStartMs).toISOString(),
    stage1: makeStage(1, '01', 300, shellStartMs),
    stage2: makeStage(2, '02', 900, shellStartMs),
    stage3: makeStage(3, '03', 1600, shellStartMs),
  };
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
  const { t } = useLocale();
  return (
    <div className="rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-5">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-[var(--ink-muted)]">{stageNumber}</span>
          <span className="text-sm font-medium text-[var(--ink-secondary)]">
            {t('streaming.stageTitle', { index: stageIndex })}
          </span>
        </div>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          {t('streaming.stageLoading', { ms: expectedMs })}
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

function StageCard({ resolved }: { resolved: StreamStageResult }) {
  const { t } = useLocale();
  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2.5">
          <span data-stage={resolved.stageIndex} className="font-mono text-xs font-semibold text-emerald-700">
            {resolved.stageNumber}
          </span>
          <h2 className="m-0 text-sm font-semibold text-[var(--ink)]">
            {t('streaming.stageTitle', { index: resolved.stageIndex })}
          </h2>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-[var(--ink-muted)]">{resolved.completedAt}</span>
          <span className="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
            +{resolved.elapsedMs} ms
          </span>
        </div>
      </div>

      <dl className="mt-4 mb-0 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('streaming.rowBoundary')}
          </dt>
          <dd className="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
            {resolved.boundary}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('streaming.rowDelay')}
          </dt>
          <dd className="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
            {resolved.delayMs} ms
          </dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('streaming.rowRuntime')}
          </dt>
          <dd className="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
            {resolved.runtime}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function StreamingPage() {
  const loaderData = useLoaderData<typeof loader>();
  const { t } = useLocale();
  const stages = [
    { num: '01', idx: 1, expectedMs: 300, promise: loaderData.stage1 },
    { num: '02', idx: 2, expectedMs: 900, promise: loaderData.stage2 },
    { num: '03', idx: 3, expectedMs: 1600, promise: loaderData.stage3 },
  ];

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
            {t('streaming.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {t('streaming.directive')}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('streaming.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('streaming.descriptionPrefix')}
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-xs">
            {loaderData.shellIso}
          </code>
          {t('streaming.descriptionSuffix')}
        </p>
      </header>

      <div className="space-y-4">
        {stages.map((stage) => (
          <Suspense
            key={stage.num}
            fallback={
              <StageSkeleton
                stageNumber={stage.num}
                stageIndex={stage.idx}
                expectedMs={stage.expectedMs}
              />
            }
          >
            <Await resolve={stage.promise}>
              {(resolved) => <StageCard resolved={resolved} />}
            </Await>
          </Suspense>
        ))}
      </div>
    </div>
  );
}
