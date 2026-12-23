<script setup lang="ts">
import staticArchitecture from "~/assets/images/static-architecture.png";

const { t } = useLocale();

useHead({
  title: computed(() => t("image.pageTitle")),
});

const remoteImageUrl =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png";
// Keep IPX input site-relative on both SSR and client hydration.
const staticImageSrc = new URL(staticArchitecture, "http://localhost").pathname;
const publicImageSrc = "/images/public-horizon.png";

const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
const rawImgStyle = { width: "auto", height: "auto", maxWidth: "none" };

const resizeVariants = [
  { id: "img-resize-64", key: "resize64" as const, labelKey: "image.resize.tier1" as const, width: 64, height: 40 },
  { id: "img-resize-256", key: "resize256" as const, labelKey: "image.resize.tier2" as const, width: 256, height: 160 },
  { id: "img-resize-640", key: "resize640" as const, labelKey: "image.resize.tier3" as const, width: 640, height: 400 },
];

const qualityVariants = [
  { id: "img-quality-5", key: "quality5" as const, labelKey: "image.quality.tierLow" as const, quality: 5 },
  { id: "img-quality-50", key: "quality50" as const, labelKey: "image.quality.tierMid" as const, quality: 50 },
  { id: "img-quality-95", key: "quality95" as const, labelKey: "image.quality.tierHigh" as const, quality: 95 },
];

type TelemetryKey =
  | "remote"
  | "static"
  | "relative"
  | "resize64"
  | "resize256"
  | "resize640"
  | "quality5"
  | "quality50"
  | "quality95";

interface TelemetryState {
  dimensions: string;
  contentType: string;
  size: string;
  url: string;
}

function emptyState(): TelemetryState {
  return { dimensions: "Loading...", contentType: "--", size: "--", url: "--" };
}

const telemetry = reactive<Record<TelemetryKey, TelemetryState>>({
  remote: emptyState(),
  static: emptyState(),
  relative: emptyState(),
  resize64: emptyState(),
  resize256: emptyState(),
  resize640: emptyState(),
  quality5: emptyState(),
  quality50: emptyState(),
  quality95: emptyState(),
});

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

const fetchedByKey: Partial<Record<TelemetryKey, string>> = {};

async function inspectImage(key: TelemetryKey, el: HTMLImageElement | null) {
  if (!el) return;
  const raw = el.currentSrc || el.getAttribute("src") || "";
  if (!raw || fetchedByKey[key] === raw) return;
  fetchedByKey[key] = raw;

  let display = raw;
  try {
    const parsed = new URL(raw, window.location.origin);
    if (parsed.origin === window.location.origin) {
      display = `${parsed.pathname}${parsed.search}`;
    }
  } catch {
    // Keep raw string
  }

  let dimensions =
    el.naturalWidth > 0 ? `${el.naturalWidth} × ${el.naturalHeight}px` : "Failed";
  let contentType = "--";
  let size = "--";

  if (el.naturalWidth > 0 && display.startsWith("/")) {
    try {
      const res = await fetch(display, {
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
              // Keep naturalWidth/naturalHeight fallback
            }
          }
        }
      }
    } catch {
      // Keep fallback values
    }
  }

  telemetry[key] = { dimensions, contentType, size, url: display };
}

const imageTargets: Array<{ key: TelemetryKey; id: string }> = [
  { key: "remote", id: "img-remote" },
  { key: "static", id: "img-static" },
  { key: "relative", id: "img-relative" },
  { key: "resize64", id: "img-resize-64" },
  { key: "resize256", id: "img-resize-256" },
  { key: "resize640", id: "img-resize-640" },
  { key: "quality5", id: "img-quality-5" },
  { key: "quality50", id: "img-quality-50" },
  { key: "quality95", id: "img-quality-95" },
];

onMounted(() => {
  for (const item of imageTargets) {
    const img = document.getElementById(item.id) as HTMLImageElement | null;
    if (!img) continue;
    if (img.complete && img.naturalWidth > 0) {
      void inspectImage(item.key, img);
    } else {
      img.addEventListener("load", () => void inspectImage(item.key, img), { once: true });
      img.addEventListener("error", () => void inspectImage(item.key, img), { once: true });
    }
  }
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
          {{ t("image.badge") }}
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          {{ t("image.endpoint") }}
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("image.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("image.desc.part1") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          &lt;NuxtImg&gt;
        </code>
        {{ t("image.desc.part2") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          /_ipx
        </code>
        {{ t("image.desc.part3") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          app/assets/
        </code>{{ t("image.desc.part4") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          public/
        </code>{{ t("image.desc.part5") }}
      </p>
    </header>

    <section class="space-y-6">
      <article class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card1.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            image.domains
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card1.desc1") }}
          <code class="font-mono">image.domains</code>{{ t("image.card1.desc2") }}
          <code class="font-mono">/_ipx</code>{{ t("image.card1.desc3") }}
        </p>
        <div class="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
          <NuxtImg
            id="img-remote"
            :src="remoteImageUrl"
            :alt="t('image.card1.alt')"
            width="640"
            height="629"
            densities="x1"
            format="webp"
            quality="75"
            :style="rawImgStyle"
          />
        </div>
        <div class="mt-3 space-y-1 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px]">
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
            <span class="text-[var(--ink)]">{{ telemetry.remote.dimensions }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
            <span class="text-[var(--ink)]">{{ telemetry.remote.contentType }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Size</span>
            <span class="text-[var(--ink)]">{{ telemetry.remote.size }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">URL</span>
            <a
              :href="telemetry.remote.url"
              target="_blank"
              rel="noreferrer"
              class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
              :title="telemetry.remote.url"
            >
              {{ telemetry.remote.url }}
            </a>
          </div>
        </div>
      </article>

      <article class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card2.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            app/assets/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card2.desc1") }}
          <code class="font-mono">~/assets/images/static-architecture.png</code>
          {{ t("image.card2.desc2") }}
          <code class="font-mono">/_nuxt/</code>
          {{ t("image.card2.desc3") }}
        </p>
        <div class="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
          <NuxtImg
            id="img-static"
            :src="staticImageSrc"
            :alt="t('image.card2.alt')"
            width="640"
            height="400"
            densities="x1"
            format="webp"
            quality="75"
            :style="rawImgStyle"
          />
        </div>
        <div class="mt-3 space-y-1 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px]">
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
            <span class="text-[var(--ink)]">{{ telemetry.static.dimensions }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
            <span class="text-[var(--ink)]">{{ telemetry.static.contentType }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Size</span>
            <span class="text-[var(--ink)]">{{ telemetry.static.size }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">URL</span>
            <a
              :href="telemetry.static.url"
              target="_blank"
              rel="noreferrer"
              class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
              :title="telemetry.static.url"
            >
              {{ telemetry.static.url }}
            </a>
          </div>
        </div>
      </article>

      <article class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card3.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            public/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card3.desc1") }}
          <code class="font-mono">/images/public-horizon.png</code>
          {{ t("image.card3.desc2") }}
          <code class="font-mono">/_ipx</code>{{ t("image.card3.desc3") }}
        </p>
        <div class="mt-3 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
          <NuxtImg
            id="img-relative"
            :src="publicImageSrc"
            :alt="t('image.card3.alt')"
            width="640"
            height="400"
            densities="x1"
            format="webp"
            quality="75"
            :style="rawImgStyle"
          />
        </div>
        <div class="mt-3 space-y-1 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px]">
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
            <span class="text-[var(--ink)]">{{ telemetry.relative.dimensions }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
            <span class="text-[var(--ink)]">{{ telemetry.relative.contentType }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">Size</span>
            <span class="text-[var(--ink)]">{{ telemetry.relative.size }}</span>
          </div>
          <div class="flex items-start justify-between gap-3">
            <span class="shrink-0 text-[var(--ink-muted)]">URL</span>
            <a
              :href="telemetry.relative.url"
              target="_blank"
              rel="noreferrer"
              class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
              :title="telemetry.relative.url"
            >
              {{ telemetry.relative.url }}
            </a>
          </div>
        </div>
      </article>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("image.resize.eyebrow") }}
      </span>
      <h2 class="mt-1 text-base font-semibold text-[var(--ink)]">
        {{ t("image.resize.heading") }}
      </h2>
      <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {{ t("image.resize.desc") }}
      </p>

      <div class="mt-5 flex flex-wrap items-end gap-5">
        <article
          v-for="variant in resizeVariants"
          :key="variant.id"
          class="flex max-w-full flex-col rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3"
        >
          <div class="mb-2 flex items-center justify-between gap-3">
            <span class="font-mono text-[11px] font-semibold text-[var(--ink)]">
              {{ t(variant.labelKey) }}
            </span>
            <span class="font-mono text-[10px] text-[var(--ink-muted)]">
              q=75 · webp
            </span>
          </div>
          <div class="overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--surface)] p-2">
            <NuxtImg
              :id="variant.id"
              :src="staticImageSrc"
              :alt="`Resized architectural study (${variant.width} × ${variant.height})`"
              :width="variant.width"
              :height="variant.height"
              densities="x1"
              format="webp"
              quality="75"
              :style="rawImgStyle"
            />
          </div>
          <div class="mt-3 min-w-[220px] space-y-1 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].dimensions }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].contentType }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Size</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].size }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">URL</span>
              <a
                :href="telemetry[variant.key].url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry[variant.key].url"
              >
                {{ telemetry[variant.key].url }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("image.quality.eyebrow") }}
      </span>
      <h2 class="mt-1 text-base font-semibold text-[var(--ink)]">
        {{ t("image.quality.heading") }}
      </h2>
      <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {{ t("image.quality.desc") }}
      </p>

      <div class="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <article
          v-for="variant in qualityVariants"
          :key="variant.id"
          class="min-w-0 rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2.5"
        >
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] font-semibold text-[var(--ink)]">
              {{ t(variant.labelKey) }}
            </span>
            <span class="font-mono text-[10px] text-[var(--ink-muted)]">
              q={{ variant.quality }} · webp
            </span>
          </div>
          <div class="overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--surface)] p-1.5">
            <NuxtImg
              :id="variant.id"
              :src="staticImageSrc"
              :alt="`Architectural study compressed at quality ${variant.quality}`"
              width="256"
              height="160"
              densities="x1"
              format="webp"
              :quality="variant.quality"
              :style="rawImgStyle"
            />
          </div>
          <div class="mt-3 space-y-1 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Dimensions</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].dimensions }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Content-Type</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].contentType }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">Size</span>
              <span class="text-[var(--ink)]">{{ telemetry[variant.key].size }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="shrink-0 text-[var(--ink-muted)]">URL</span>
              <a
                :href="telemetry[variant.key].url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry[variant.key].url"
              >
                {{ telemetry[variant.key].url }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("image.matrix.heading") }}
      </h2>
      <div class="mt-3 overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <th class="py-2 pr-4">{{ t("image.matrix.col.sourceType") }}</th>
              <th class="py-2 pr-4">{{ t("image.matrix.col.input") }}</th>
              <th class="py-2 pr-4">{{ t("image.matrix.col.endpoint") }}</th>
              <th class="py-2">{{ t("image.matrix.col.notes") }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row1.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">zos.alipayobjects.com/...</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row1.notes") }}</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row2.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">~/assets/images/static-architecture.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row2.notes") }}</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row3.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">/images/public-horizon.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row3.notes") }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
