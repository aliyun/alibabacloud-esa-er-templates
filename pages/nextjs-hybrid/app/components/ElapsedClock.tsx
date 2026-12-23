"use client";

import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";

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

interface ElapsedClockProps {
  generatedAt: string;
  generationId?: string;
  revalidateSeconds?: number;
}

export function ElapsedClock({
  generatedAt,
  generationId,
  revalidateSeconds,
}: ElapsedClockProps) {
  const { locale, t } = useLocale();
  const isZh = locale === "zh";
  const [tick, setTick] = useState<{ nowMs: number; perfNow: number } | null>(
    null
  );
  const [probe, setProbe] = useState<EsaIsrProbeResultDetail | null>(null);
  const [pageGenId, setPageGenId] = useState<string | null>(
    generationId ?? null
  );

  useEffect(() => {
    const updateTick = () =>
      setTick({ nowMs: Date.now(), perfNow: performance.now() });
    updateTick();
    const id = window.setInterval(updateTick, 500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!revalidateSeconds) {
      setProbe(null);
      return;
    }

    const domGenId =
      generationId ??
      document
        .querySelector("[data-isr-generation-id]")
        ?.getAttribute("data-isr-generation-id") ??
      null;
    setPageGenId(domGenId);

    const currentPath = window.location.pathname;
    const cached = window.__esaLastIsrProbeResult;
    if (
      cached &&
      cached.path === currentPath &&
      performance.now() - cached.sampledAt < 5000
    ) {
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

    window.addEventListener("esa-isr-probe-result", onProbeResult);
    return () =>
      window.removeEventListener("esa-isr-probe-result", onProbeResult);
  }, [generatedAt, generationId, revalidateSeconds]);

  const generatedMs = Date.parse(generatedAt);
  const originElapsed =
    tick !== null && !Number.isNaN(generatedMs)
      ? Math.max(0, Math.floor((tick.nowMs - generatedMs) / 1000))
      : null;

  const l1LiveAge =
    revalidateSeconds && tick !== null && probe && probe.age !== null
      ? probe.age +
        Math.max(0, Math.floor((tick.perfNow - probe.sampledAt) / 1000))
      : null;

  const snapshotSuperseded = Boolean(
    revalidateSeconds &&
      probe &&
      pageGenId &&
      probe.generationId &&
      pageGenId !== probe.generationId
  );

  const syncedWithL1 = Boolean(
    revalidateSeconds && !snapshotSuperseded && l1LiveAge !== null
  );
  const activeAge = syncedWithL1 ? l1LiveAge : originElapsed;

  const progress =
    revalidateSeconds !== undefined
      ? snapshotSuperseded
        ? 100
        : activeAge !== null
          ? Math.min(100, Math.round((activeAge / revalidateSeconds) * 100))
          : 0
      : null;

  const isStale = Boolean(
    revalidateSeconds !== undefined &&
      (snapshotSuperseded ||
        (activeAge !== null && activeAge >= revalidateSeconds))
  );

  const sourceBadge =
    revalidateSeconds === undefined
      ? null
      : snapshotSuperseded
        ? {
            text: isZh ? "L1 快照已更新" : "L1 Snapshot Updated",
            cls: "border-amber-300 bg-amber-50 text-amber-800",
          }
        : syncedWithL1
          ? {
              text: isZh ? "已对齐 L1 Age" : "Synced with L1 Age",
              cls: "border-emerald-200 bg-emerald-50 text-emerald-800",
            }
          : probe
            ? {
                text: isZh
                  ? "本地时钟估算（无 L1 Age 头）"
                  : "Local Clock Est. (no L1 Age)",
                cls: "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]",
              }
            : {
                text: isZh ? "正在对齐 L1 Age…" : "Syncing L1 Age…",
                cls: "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]",
              };

  const primaryLabel =
    revalidateSeconds === undefined
      ? t("clock.ageLabel")
      : syncedWithL1
        ? isZh
          ? "L1 缓存年龄（Age）"
          : "L1 Cache Age"
        : isZh
          ? "源站快照耗时（本地估算）"
          : "Origin Snapshot (Local Est.)";

  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            {t("clock.heading")}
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
          {tick !== null
            ? new Date(tick.nowMs).toISOString()
            : t("clock.synchronizing")}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <div>
          <div className="text-xs text-[var(--ink-muted)]">{primaryLabel}</div>
          <div className="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
            {activeAge !== null ? `${activeAge}s` : "--"}
          </div>
        </div>

        {revalidateSeconds !== undefined && (
          <div>
            <div className="text-xs text-[var(--ink-muted)]">
              {t("clock.windowLabel")}
            </div>
            <div className="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
              {snapshotSuperseded && probe?.generationId
                ? isZh
                  ? `L1 已切换为新快照 ${probe.generationId}${
                      l1LiveAge !== null ? `（Age ${l1LiveAge}s）` : ""
                    } — 刷新页面查看`
                  : `L1 now serves newer snapshot ${probe.generationId}${
                      l1LiveAge !== null ? ` (Age ${l1LiveAge}s)` : ""
                    } — reload page to view`
                : activeAge !== null
                  ? isStale
                    ? t("clock.expired", {
                        elapsed: activeAge,
                        window: revalidateSeconds,
                      })
                    : t("clock.fresh", {
                        elapsed: activeAge,
                        window: revalidateSeconds,
                      })
                  : `${revalidateSeconds}s`}
            </div>
          </div>
        )}

        {syncedWithL1 && originElapsed !== null && (
          <div>
            <div className="text-xs text-[var(--ink-muted)]">
              {isZh
                ? "源站快照耗时（本地估算）"
                : "Origin Snapshot (Local Est.)"}
            </div>
            <div className="mt-0.5 font-mono text-sm font-medium text-[var(--ink-secondary)]">
              {`${originElapsed}s`}
            </div>
          </div>
        )}
      </div>

      {progress !== null && (
        <div className="mt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
            <div
              className={`h-full transition-all duration-500 ${
                isStale ? "bg-amber-600" : "bg-[var(--accent)]"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
