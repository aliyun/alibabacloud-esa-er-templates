"use client";

import { useEffect, useState } from "react";

interface Props {
  targetId: string;
}

const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

export function ImageTelemetry({ targetId }: Props) {
  const [info, setInfo] = useState<{
    src: string;
    dimensions: string;
    contentType: string;
    size: string;
  } | null>(null);

  useEffect(() => {
    const img = document.getElementById(targetId) as HTMLImageElement | null;
    if (!img) return;

    let cancelled = false;
    let lastUrl = "";

    const inspect = async () => {
      const raw = img.currentSrc || img.getAttribute("src") || "";
      if (!raw || raw === lastUrl) return;
      lastUrl = raw;

      let displaySrc = raw;
      try {
        const parsed = new URL(raw, window.location.origin);
        if (parsed.origin === window.location.origin) {
          displaySrc = `${parsed.pathname}${parsed.search}`;
        }
      } catch {
        // Keep raw src
      }

      let dimensions =
        img.naturalWidth > 0 ? `${img.naturalWidth} × ${img.naturalHeight}px` : "--";
      let contentType = "--";
      let size = "--";

      if (displaySrc.startsWith("/")) {
        try {
          const res = await fetch(displaySrc, {
            cache: "force-cache",
            headers: { Accept: IMAGE_ACCEPT },
          });
          if (res.ok) {
            const rawCt = res.headers.get("content-type");
            if (rawCt) contentType = rawCt.split(";")[0]?.trim() || rawCt;
            const blob = await res.blob();
            if (blob.size > 0) {
              size = formatBytes(blob.size);
              if (typeof createImageBitmap === "function") {
                try {
                  const bitmap = await createImageBitmap(blob);
                  if (bitmap.width > 0 && bitmap.height > 0) {
                    dimensions = `${bitmap.width} × ${bitmap.height}px`;
                  }
                  bitmap.close?.();
                } catch {
                  // Fallback to naturalWidth/naturalHeight
                }
              }
            }
          }
        } catch {
          // Keep fallback values
        }
      }

      if (!cancelled) {
        setInfo({ src: displaySrc, dimensions, contentType, size });
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      void inspect();
    } else {
      img.addEventListener("load", inspect);
    }

    return () => {
      cancelled = true;
      img.removeEventListener("load", inspect);
    };
  }, [targetId]);

  if (!info) {
    return (
      <div className="mt-3 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
        Loading...
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-1 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px]">
      <div className="flex items-start justify-between gap-3">
        <span className="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
        <span className="text-[var(--ink)]">{info.dimensions}</span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <span className="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
        <span className="text-[var(--ink)]">{info.contentType}</span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <span className="shrink-0 text-[var(--ink-muted)]">Size</span>
        <span className="text-[var(--ink)]">{info.size}</span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <span className="shrink-0 text-[var(--ink-muted)]">URL</span>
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
