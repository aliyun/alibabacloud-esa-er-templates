"use client";

import staticArchitecture from "../assets/static-architecture.png";
import { useLocale } from "../i18n/LocaleProvider";
import Image from "next/image";
import { ImageTelemetry } from "./ImageTelemetry";

const RESIZE_VARIANTS = [
  {
    id: "img-resize-64",
    labelKey: "image.resize.tier1" as const,
    width: 64,
    height: 40,
  },
  {
    id: "img-resize-256",
    labelKey: "image.resize.tier2" as const,
    width: 256,
    height: 160,
  },
  {
    id: "img-resize-640",
    labelKey: "image.resize.tier3" as const,
    width: 640,
    height: 400,
  },
];

const QUALITY_VARIANTS = [
  {
    id: "img-quality-5",
    labelKey: "image.quality.tierLow" as const,
    quality: 5,
  },
  {
    id: "img-quality-50",
    labelKey: "image.quality.tierMid" as const,
    quality: 50,
  },
  {
    id: "img-quality-95",
    labelKey: "image.quality.tierHigh" as const,
    quality: 95,
  },
];

export function ImageComparisonLab() {
  const { t } = useLocale();

  return (
    <>
      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t("image.resize.eyebrow")}
        </span>
        <h2 className="mt-1 text-base font-semibold text-[var(--ink)]">
          {t("image.resize.heading")}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {t("image.resize.desc")}
        </p>

        <div className="mt-5 flex flex-wrap items-end gap-5">
          {RESIZE_VARIANTS.map((variant) => (
            <article
              key={variant.id}
              className="flex max-w-full flex-col rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold text-[var(--ink)]">
                  {t(variant.labelKey)}
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  q=75
                </span>
              </div>
              <div className="overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--surface)] p-2">
                <Image
                  id={variant.id}
                  src={staticArchitecture}
                  alt={`Resized architectural study (${variant.width} × ${variant.height})`}
                  width={variant.width}
                  height={variant.height}
                  quality={75}
                />
              </div>
              <div className="min-w-[220px]">
                <ImageTelemetry targetId={variant.id} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t("image.quality.eyebrow")}
        </span>
        <h2 className="mt-1 text-base font-semibold text-[var(--ink)]">
          {t("image.quality.heading")}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {t("image.quality.desc")}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {QUALITY_VARIANTS.map((variant) => (
            <article
              key={variant.id}
              className="min-w-0 rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2.5"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--ink)]">
                  {t(variant.labelKey)}
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  q={variant.quality}
                </span>
              </div>
              <div className="overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--surface)] p-1.5">
                <Image
                  id={variant.id}
                  src={staticArchitecture}
                  alt={`Architectural study compressed at quality ${variant.quality}`}
                  width={256}
                  height={160}
                  quality={variant.quality}
                />
              </div>
              <ImageTelemetry targetId={variant.id} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
