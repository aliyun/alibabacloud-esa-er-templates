"use client";

import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";

interface Props {
  targetId: string;
}

export function ImageTelemetry({ targetId }: Props) {
  const { t } = useLocale();
  const [info, setInfo] = useState<{
    src: string;
    natural: string | null;
    rendered: string;
  } | null>(null);

  useEffect(() => {
    const img = document.getElementById(targetId) as HTMLImageElement | null;
    if (!img) return;

    const read = () => {
      const current = img.currentSrc || img.getAttribute("src") || "";
      let displaySrc = current;
      try {
        const parsed = new URL(current, window.location.origin);
        if (parsed.origin === window.location.origin) {
          displaySrc = `${parsed.pathname}${parsed.search}`;
        }
      } catch {
        // Keep raw src string
      }
      setInfo({
        src: displaySrc,
        natural:
          img.naturalWidth > 0
            ? `${img.naturalWidth} × ${img.naturalHeight}px`
            : null,
        rendered: `${Math.round(img.clientWidth)} × ${Math.round(img.clientHeight)}px`,
      });
    };

    if (img.complete && img.naturalWidth > 0) {
      read();
    } else {
      img.addEventListener("load", read);
      return () => img.removeEventListener("load", read);
    }
  }, [targetId]);

  if (!info) {
    return (
      <div className="mt-3 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
        {t("image.telemetry.waiting")}
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
      <div className="flex items-start justify-between gap-2">
        <span className="shrink-0 text-[var(--ink-muted)]">
          {t("image.telemetry.decoded")}
        </span>
        <span className="text-[var(--ink)]">
          {info.natural ?? t("image.telemetry.loading")}
        </span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <span className="shrink-0 text-[var(--ink-muted)]">
          {t("image.telemetry.resolvedUrl")}
        </span>
        <a
          href={info.src}
          target="_blank"
          rel="noreferrer"
          className="min-w-0 truncate text-right text-[var(--accent)] hover:underline"
          title={info.src}
        >
          {info.src}
        </a>
      </div>
    </div>
  );
}
