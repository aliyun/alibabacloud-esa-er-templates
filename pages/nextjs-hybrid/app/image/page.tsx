import type { Metadata } from "next";
import staticArchitecture from "../assets/static-architecture.png";
import { T } from "../i18n/LocaleProvider";
import Image from "next/image";
import { ImageComparisonLab } from "./ImageComparisonLab";
import { ImageTelemetry } from "./ImageTelemetry";

export const metadata: Metadata = {
  title: "Image Optimization",
};

const REMOTE_IMAGE_URL =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png";

export default function ImageOptimizationPage() {
  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
            <T k="image.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            <T k="image.endpointLabel" />
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="image.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="image.desc1" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            next/image
          </code>
          <T k="image.desc2" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            srcSet
          </code>
          <T k="image.desc3" />
          <code className="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
            public/
          </code>
          <T k="image.desc4" />
        </p>
      </header>

      <section className="space-y-6">
        <article className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              <T k="image.card1.title" />
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              remotePatterns
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <T k="image.card1.desc1" />
            <code className="font-mono">images.remotePatterns</code>
            <T k="image.card1.desc2" />
            <code className="font-mono">/_next/image</code>
            <T k="image.card1.desc3" />
          </p>
          <div className="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
            <Image
              id="img-remote"
              src={REMOTE_IMAGE_URL}
              alt="Remote PNG image optimized by Next.js"
              width={640}
              height={629}
              quality={75}
            />
          </div>
          <ImageTelemetry targetId="img-remote" />
        </article>

        <article className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              <T k="image.card2.title" />
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              placeholder=&quot;blur&quot;
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <T k="image.card2.desc1" />
            <code className="font-mono">app/assets/static-architecture.png</code>
            <T k="image.card2.desc2" />
          </p>
          <div className="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
            <Image
              id="img-static"
              src={staticArchitecture}
              alt="Statically imported architectural study optimized by Next.js"
              placeholder="blur"
              width={640}
              height={400}
              quality={75}
            />
          </div>
          <ImageTelemetry targetId="img-static" />
        </article>

        <article className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              <T k="image.card3.title" />
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
              public/
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            <T k="image.card3.desc1" />
            <code className="font-mono">/images/public-horizon.png</code>
            <T k="image.card3.desc2" />
          </p>
          <div className="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
            <Image
              id="img-relative"
              src="/images/public-horizon.png"
              alt="Public relative path horizon study optimized by Next.js"
              width={640}
              height={400}
              quality={75}
            />
          </div>
          <ImageTelemetry targetId="img-relative" />
        </article>
      </section>

      <ImageComparisonLab />

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          <T k="image.matrix.heading" />
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                <th className="py-2 pr-4">
                  <T k="image.matrix.col.source" />
                </th>
                <th className="py-2 pr-4">
                  <T k="image.matrix.col.input" />
                </th>
                <th className="py-2 pr-4">
                  <T k="image.matrix.col.endpoint" />
                </th>
                <th className="py-2">
                  <T k="image.matrix.col.notes" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">
                  <T k="image.matrix.row1.source" />
                </td>
                <td className="py-2.5 pr-4 font-mono">zos.alipayobjects.com/...</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">
                  <T k="image.matrix.row1.notes" />
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">
                  <T k="image.matrix.row2.source" />
                </td>
                <td className="py-2.5 pr-4 font-mono">app/assets/static-architecture.png</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">
                  <T k="image.matrix.row2.notes" />
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium text-[var(--ink)]">
                  <T k="image.matrix.row3.source" />
                </td>
                <td className="py-2.5 pr-4 font-mono">/images/public-horizon.png</td>
                <td className="py-2.5 pr-4 font-mono">/_next/image</td>
                <td className="py-2.5">
                  <T k="image.matrix.row3.notes" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
