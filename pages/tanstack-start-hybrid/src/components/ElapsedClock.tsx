import { useEffect, useState } from 'react';
import { useLocale } from '../locale';

export interface EsaIsrProbeResultDetail {
  path: string;
  age: number | null;
  sampledAt: number;
  generationId: string | null;
  generatedAt: string | null;
  cacheStatus: string | null;
}

declare global {
  interface Window {
    __esaLastIsrProbeResult?: EsaIsrProbeResultDetail;
  }
}

export function ElapsedClock({
  generatedAt,
  generationId,
  ttlSeconds,
}: {
  generatedAt: string;
  generationId?: string;
  ttlSeconds?: number;
}) {
  const { t } = useLocale();
  const [tick, setTick] = useState<{ nowMs: number; perfNow: number } | null>(null);
  const [probe, setProbe] = useState<EsaIsrProbeResultDetail | null>(null);
  const [pageGenId, setPageGenId] = useState<string | null>(generationId ?? null);

  useEffect(() => {
    const updateTick = () => setTick({ nowMs: Date.now(), perfNow: performance.now() });
    updateTick();
    const id = window.setInterval(updateTick, 500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ttlSeconds) {
      setProbe(null);
      return;
    }

    const domGenId =
      generationId ??
      document.querySelector('[data-isr-generation-id]')?.getAttribute('data-isr-generation-id') ??
      null;
    setPageGenId(domGenId);

    const currentPath = window.location.pathname;
    const cached = window.__esaLastIsrProbeResult;
    if (cached && cached.path === currentPath && performance.now() - cached.sampledAt < 5000) {
      setProbe(cached);
    } else {
      setProbe(null);
    }

    const onProbeResult = (event: Event) => {
      const detail = (event as CustomEvent<EsaIsrProbeResultDetail>).detail;
      if (!detail || detail.path !== window.location.pathname) return;
      setProbe(detail);
      setTick({ nowMs: Date.now(), perfNow: performance.now() });
    };

    window.addEventListener('esa-isr-probe-result', onProbeResult);
    return () => window.removeEventListener('esa-isr-probe-result', onProbeResult);
  }, [generatedAt, generationId, ttlSeconds]);

  const generatedMs = Date.parse(generatedAt);
  const originElapsed =
    tick !== null && !Number.isNaN(generatedMs)
      ? Math.max(0, Math.floor((tick.nowMs - generatedMs) / 1000))
      : null;

  const l1LiveAge =
    ttlSeconds && tick !== null && probe && probe.age !== null
      ? probe.age + Math.max(0, Math.floor((tick.perfNow - probe.sampledAt) / 1000))
      : null;

  const snapshotSuperseded = Boolean(
    ttlSeconds && probe && pageGenId && probe.generationId && pageGenId !== probe.generationId
  );

  const syncedWithL1 = Boolean(ttlSeconds && !snapshotSuperseded && l1LiveAge !== null);
  const activeAge = syncedWithL1 ? l1LiveAge : originElapsed;

  const pct = ttlSeconds
    ? snapshotSuperseded
      ? 100
      : activeAge !== null
        ? Math.min(100, Math.round((activeAge / ttlSeconds) * 100))
        : 0
    : 0;

  const isExpired = Boolean(
    ttlSeconds && (snapshotSuperseded || (activeAge !== null && activeAge >= ttlSeconds))
  );

  const sourceBadge = !ttlSeconds
    ? null
    : snapshotSuperseded
      ? {
          text: t('L1 Snapshot Updated', 'L1 快照已更新'),
          cls: 'border-amber-300 bg-amber-50 text-amber-800',
        }
      : syncedWithL1
        ? {
            text: t('Synced with L1 Age', '已对齐 L1 Age'),
            cls: 'border-emerald-200 bg-emerald-50 text-emerald-800',
          }
        : probe
          ? {
              text: t('Local Clock Est. (no L1 Age)', '本地时钟估算（无 L1 Age 头）'),
              cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
            }
          : {
              text: t('Syncing L1 Age…', '正在对齐 L1 Age…'),
              cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
            };

  const primaryLabel = !ttlSeconds
    ? t('Snapshot Age', '快照年龄')
    : syncedWithL1
      ? t('L1 Cache Age', 'L1 缓存年龄（Age）')
      : t('Origin Snapshot (Local Est.)', '源站快照耗时（本地估算）');

  return (
    <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            {t('Browser Clock vs. Server Snapshot', '浏览器时钟与服务端快照')}
          </span>
          {sourceBadge ? (
            <span
              className={`rounded-xs border px-1.5 py-0.5 font-mono text-[10px] font-medium ${sourceBadge.cls}`}
            >
              {sourceBadge.text}
            </span>
          ) : null}
        </div>
        <span className="font-mono text-xs text-[var(--ink-secondary)]">
          {tick !== null ? new Date(tick.nowMs).toISOString() : t('Synchronizing...', '正在同步…')}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <div>
          <div className="text-xs text-[var(--ink-muted)]">{primaryLabel}</div>
          <div className="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
            {activeAge !== null ? `${activeAge}s` : '--'}
          </div>
        </div>
        {ttlSeconds !== undefined && (
          <div>
            <div className="text-xs text-[var(--ink-muted)]">{t('Cache Window', '缓存有效期')}</div>
            <div className="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
              {snapshotSuperseded && probe?.generationId
                ? t(
                    `L1 now serves newer snapshot ${probe.generationId}${l1LiveAge !== null ? ` (Age ${l1LiveAge}s)` : ''} — reload page to view`,
                    `L1 已切换为新快照 ${probe.generationId}${l1LiveAge !== null ? `（Age ${l1LiveAge}s）` : ''} — 刷新页面查看`
                  )
                : activeAge === null
                  ? t(`${ttlSeconds}s window`, `${ttlSeconds} 秒窗口`)
                  : isExpired
                    ? t(
                        `Expired (${activeAge}s / ${ttlSeconds}s) — reload to revalidate`,
                        `已过期（${activeAge} 秒 / ${ttlSeconds} 秒），刷新可触发再验证`
                      )
                    : t(`Fresh (${activeAge}s / ${ttlSeconds}s)`, `有效（${activeAge} 秒 / ${ttlSeconds} 秒）`)}
            </div>
          </div>
        )}
        {syncedWithL1 && originElapsed !== null && (
          <div>
            <div className="text-xs text-[var(--ink-muted)]">
              {t('Origin Snapshot (Local Est.)', '源站快照耗时（本地估算）')}
            </div>
            <div className="mt-0.5 font-mono text-sm font-medium text-[var(--ink-secondary)]">
              {`${originElapsed}s`}
            </div>
          </div>
        )}
      </div>
      {ttlSeconds !== undefined && (
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
          <div
            className={`h-full transition-all duration-500 ${
              isExpired ? 'bg-amber-600' : 'bg-[var(--accent)]'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </section>
  );
}
