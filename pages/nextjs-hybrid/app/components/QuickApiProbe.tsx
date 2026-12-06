"use client";

import { useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";

interface PingResult {
  timestamp: string;
  requestId: string;
  runtime: string;
  latencyMs: number;
}

const FALLBACK_ERROR_SENTINEL = "__REQUEST_FAILED__";

export function QuickApiProbe() {
  const { t } = useLocale();
  const [result, setResult] = useState<PingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runProbe() {
    setLoading(true);
    setError(null);
    const start = performance.now();
    try {
      const res = await fetch("/api/time?label=overview-probe", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setResult({
        timestamp: data.timestamp,
        requestId: data.requestId,
        runtime: data.runtime,
        latencyMs: Math.round(performance.now() - start),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : FALLBACK_ERROR_SENTINEL
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[var(--ink)]">
            {t("probe.title")}
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            {t("probe.descPrefix")}
            <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-[11px]">
              GET /api/time
            </code>
            {t("probe.descSuffix")}
          </p>
        </div>
        <button
          type="button"
          onClick={runProbe}
          disabled={loading}
          className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {loading ? t("probe.button.loading") : t("probe.button.idle")}
        </button>
      </div>

      {error && (
        <p className="mt-3 font-mono text-xs text-red-700">
          {t("probe.error", {
            error:
              error === FALLBACK_ERROR_SENTINEL
                ? t("probe.requestFailed")
                : error,
          })}
        </p>
      )}

      {result && (
        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-4">
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {t("probe.field.serverUtc")}
            </dt>
            <dd className="mt-1 font-mono text-xs text-[var(--ink)]">
              {result.timestamp}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {t("probe.field.requestId")}
            </dt>
            <dd className="mt-1 font-mono text-xs text-[var(--ink)]">
              {result.requestId}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {t("probe.field.runtime")}
            </dt>
            <dd className="mt-1 font-mono text-xs text-[var(--ink)]">
              {result.runtime}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {t("probe.field.roundTrip")}
            </dt>
            <dd className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
              {result.latencyMs} ms
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
