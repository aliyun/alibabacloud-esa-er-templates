<script setup lang="ts">
const props = defineProps<{
  targetPath?: string;
}>();

const { t } = useLocale();

const PRIMARY_CACHE_HEADERS = [
  "x-esa-cache",
  "x-site-cache-status",
  "age",
  "cache-control",
  "cdn-cache-control",
  "cache-tag",
  "etag",
  "vary",
  "date",
  "server-timing",
] as const;

const EXTRA_HEADER_PATTERN =
  /^(?:x-esa-|x-site-cache|x-swift-|ali-swift-|x-cache|x-nitro-|last-modified$|expires$|pragma$)/i;

interface HeaderRow {
  name: string;
  value: string | null;
}

interface ProbeRecord {
  id: number;
  probedAt: string;
  status: number;
  latencyMs: number;
  generationId: string | null;
  generatedAt: string | null;
  headers: HeaderRow[];
  summary: {
    esaCache: string | null;
    age: string | null;
    cacheControl: string | null;
    cdnCacheControl: string | null;
    cacheTag: string | null;
  };
}

function collectCacheHeaders(headers: Headers): HeaderRow[] {
  const seen = new Set<string>(PRIMARY_CACHE_HEADERS);
  const rows: HeaderRow[] = PRIMARY_CACHE_HEADERS.map((name) => ({
    name,
    value: headers.get(name),
  }));
  const extras: HeaderRow[] = [];
  headers.forEach((value, name) => {
    const lower = name.toLowerCase();
    if (!seen.has(lower) && EXTRA_HEADER_PATTERN.test(lower)) {
      seen.add(lower);
      extras.push({ name: lower, value });
    }
  });
  extras.sort((a, b) => a.name.localeCompare(b.name));
  return [...rows, ...extras];
}

const loading = ref(false);
const error = ref<string | null>(null);
const records = ref<ProbeRecord[]>([]);
let seq = 0;

const latest = computed(() => records.value[0] ?? null);

async function runProbe() {
  loading.value = true;
  error.value = null;
  const start = performance.now();
  try {
    const path = props.targetPath ?? window.location.pathname;
    const target = path === window.location.pathname ? path + window.location.search : path;
    const res = await fetch(target, {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
      headers: {
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
    });
    const sampledAt = performance.now();
    const html = await res.text();
    const latencyMs = Math.round(performance.now() - start);
    const headers = collectCacheHeaders(res.headers);
    const generationId =
      html.match(/data-isr-generation-id="([^"]+)"/)?.[1] ?? null;
    const generatedAt =
      html.match(/data-isr-generated-at="([^"]+)"/)?.[1] ?? null;
    const rawAge = res.headers.get("age");
    const parsedAge =
      rawAge !== null && /^\d+$/.test(rawAge.trim())
        ? Number.parseInt(rawAge.trim(), 10)
        : null;
    const cacheStatus =
      [res.headers.get("x-site-cache-status"), res.headers.get("x-esa-cache")]
        .filter(Boolean)
        .join(" / ") || null;

    const probeResult = {
      path,
      age: parsedAge,
      sampledAt,
      generationId,
      generatedAt,
      cacheStatus,
    };
    (
      window as Window & { __esaLastIsrProbeResult?: typeof probeResult }
    ).__esaLastIsrProbeResult = probeResult;
    window.dispatchEvent(
      new CustomEvent("esa-isr-probe-result", { detail: probeResult })
    );

    seq += 1;
    const record: ProbeRecord = {
      id: seq,
      probedAt: new Date().toISOString(),
      status: res.status,
      latencyMs,
      generationId,
      generatedAt,
      headers,
      summary: {
        esaCache: cacheStatus,
        age: rawAge,
        cacheControl: res.headers.get("cache-control"),
        cdnCacheControl: res.headers.get("cdn-cache-control"),
        cacheTag: res.headers.get("cache-tag"),
      },
    };

    const headerMap = Object.fromEntries(
      headers.filter((h) => h.value !== null).map((h) => [h.name, h.value])
    );
    console.log(`[ESA ISR #${record.id}] GET ${target}`, {
      status: record.status,
      latencyMs: record.latencyMs,
      generationId: record.generationId,
      generatedAt: record.generatedAt,
      headers: headerMap,
    });

    records.value = [record, ...records.value].slice(0, 10);
  } catch (err) {
    error.value = err instanceof Error ? err.message : t("isr.inspector.error");
  } finally {
    loading.value = false;
  }
}

function clearRecords() {
  seq = 0;
  records.value = [];
}

function onExternalProbe() {
  void runProbe();
}

onMounted(() => {
  void runProbe();
  window.addEventListener("esa-isr-probe", onExternalProbe);
});

onUnmounted(() => {
  window.removeEventListener("esa-isr-probe", onExternalProbe);
});
</script>

<template>
  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
      <div>
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("isr.inspector.heading") }}
        </h2>
        <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
          {{
            props.targetPath
              ? t("isr.inspector.subtitle").replaceAll("/isr", props.targetPath)
              : t("isr.inspector.subtitle")
          }}
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          :disabled="loading"
          class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          @click="runProbe"
        >
          {{
            loading
              ? t("isr.inspector.probing")
              : props.targetPath
                ? t("isr.inspector.probeButton").replaceAll("/isr", props.targetPath)
                : t("isr.inspector.probeButton")
          }}
        </button>
        <button
          v-if="records.length > 0"
          type="button"
          class="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
          @click="clearRecords"
        >
          {{ t("isr.inspector.clear") }}
        </button>
      </div>
    </div>

    <div
      v-if="error"
      class="border-b border-red-200 bg-red-50 px-5 py-2.5 font-mono text-xs text-red-700"
    >
      {{ error }}
    </div>

    <div v-if="latest" class="divide-y divide-[var(--border)]">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 bg-[var(--surface-subtle)] px-5 py-2.5 font-mono text-xs text-[var(--ink-secondary)]">
        <span>
          <strong class="text-[var(--ink)]">#{{ latest.id }}</strong> · HTTP {{ latest.status }}
        </span>
        <span>{{ latest.latencyMs }} ms</span>
        <span v-if="latest.generationId">
          {{ t("isr.inspector.snapshotId") }}:
          <strong class="text-[var(--accent)]">{{ latest.generationId }}</strong>
        </span>
        <span v-if="latest.generatedAt">{{ latest.generatedAt }}</span>
      </div>

      <div
        v-for="row in latest.headers"
        :key="row.name"
        class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4"
      >
        <div class="font-mono text-xs font-medium text-[var(--ink-muted)] sm:col-span-3">
          {{ row.name }}
        </div>
        <div
          class="break-all font-mono text-xs sm:col-span-9"
          :class="row.value !== null ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]/70'"
        >
          {{ row.value ?? t("isr.inspector.notPresent") }}
        </div>
      </div>
    </div>

    <div v-if="records.length > 0" class="border-t border-[var(--border)] px-5 py-3.5">
      <div class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("isr.inspector.historyHeading", { count: records.length }) }}
      </div>
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left font-mono text-[11px]">
          <thead>
            <tr class="border-b border-[var(--border)] text-[var(--ink-muted)]">
              <th class="py-1.5 pr-3">#</th>
              <th class="py-1.5 pr-3">UTC</th>
              <th class="py-1.5 pr-3">Snapshot</th>
              <th class="py-1.5 pr-3">Cache (L1 / L2)</th>
              <th class="py-1.5 pr-3">Age</th>
              <th class="py-1.5 pr-3">Cache-Control</th>
              <th class="py-1.5 text-right">RTT</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
            <tr v-for="rec in records" :key="rec.id">
              <td class="py-1.5 pr-3 font-semibold text-[var(--ink)]">#{{ rec.id }}</td>
              <td class="whitespace-nowrap py-1.5 pr-3">{{ rec.probedAt.slice(11, 23) }}</td>
              <td class="whitespace-nowrap py-1.5 pr-3 font-semibold text-[var(--accent)]">
                {{ rec.generationId ?? "--" }}
              </td>
              <td class="whitespace-nowrap py-1.5 pr-3">{{ rec.summary.esaCache ?? "--" }}</td>
              <td class="whitespace-nowrap py-1.5 pr-3">{{ rec.summary.age ?? "--" }}</td>
              <td class="max-w-xs truncate py-1.5 pr-3">{{ rec.summary.cacheControl ?? "--" }}</td>
              <td class="whitespace-nowrap py-1.5 text-right">{{ rec.latencyMs }} ms</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
