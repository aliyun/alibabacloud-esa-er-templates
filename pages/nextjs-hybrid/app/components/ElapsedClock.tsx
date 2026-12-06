"use client";

import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";

interface ElapsedClockProps {
  generatedAt: string;
  revalidateSeconds?: number;
}

export function ElapsedClock({
  generatedAt,
  revalidateSeconds,
}: ElapsedClockProps) {
  const { t } = useLocale();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const generatedMs = Date.parse(generatedAt);
  const elapsedSec =
    now !== null && !Number.isNaN(generatedMs)
      ? Math.max(0, Math.floor((now - generatedMs) / 1000))
      : null;

  const progress =
    revalidateSeconds && elapsedSec !== null
      ? Math.min(100, Math.round((elapsedSec / revalidateSeconds) * 100))
      : null;

  const isStale =
    revalidateSeconds !== undefined &&
    elapsedSec !== null &&
    elapsedSec >= revalidateSeconds;

  return (
    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
          {t("clock.heading")}
        </span>
        <span className="font-mono text-xs text-[var(--ink-secondary)]">
          {now ? new Date(now).toISOString() : t("clock.synchronizing")}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <div>
          <div className="text-xs text-[var(--ink-muted)]">
            {t("clock.ageLabel")}
          </div>
          <div className="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
            {elapsedSec !== null ? `${elapsedSec}s` : "--"}
          </div>
        </div>

        {revalidateSeconds !== undefined && (
          <div>
            <div className="text-xs text-[var(--ink-muted)]">
              {t("clock.windowLabel")}
            </div>
            <div className="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
              {elapsedSec !== null
                ? isStale
                  ? t("clock.expired", {
                      elapsed: elapsedSec,
                      window: revalidateSeconds,
                    })
                  : t("clock.fresh", {
                      elapsed: elapsedSec,
                      window: revalidateSeconds,
                    })
                : `${revalidateSeconds}s`}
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
