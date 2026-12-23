<script setup lang="ts">
import type { MessageKey } from "~/i18n/messages";

const { t } = useLocale();

useHead({
  title: computed(() => t("streaming.pageTitle")),
});

interface StreamChunk {
  requestId: string;
  stageNumber: string;
  title: string;
  completedAt: string;
  elapsedMs: number;
  rows: Array<{ label: string; value: string }>;
}

const { data: shell } = await useAsyncData("streaming-shell", async () => ({
  shellRenderedAt: new Date().toISOString(),
}));

const expectedStages: Array<{
  stageNumber: string;
  titleKey: MessageKey;
  expectedMs: number;
}> = [
  { stageNumber: "01", titleKey: "streaming.stage.01", expectedMs: 300 },
  { stageNumber: "02", titleKey: "streaming.stage.02", expectedMs: 900 },
  { stageNumber: "03", titleKey: "streaming.stage.03", expectedMs: 1600 },
];

const rowLabelKeys: Record<string, MessageKey> = {
  Transport: "streaming.row.label.transport",
  "Simulated Delay": "streaming.row.label.simulatedDelay",
  "Server Runtime": "streaming.row.label.serverRuntime",
  Engine: "streaming.row.label.engine",
  "Cumulative Target": "streaming.row.label.cumulativeTarget",
  Progress: "streaming.row.label.progress",
  "Buffering Header": "streaming.row.label.bufferingHeader",
};

const rowValueKeys: Record<string, MessageKey> = {
  "Chunked ReadableStream (NDJSON)": "streaming.row.value.ndjson",
  "2 / 3 chunks": "streaming.row.value.progress2",
  "3 / 3 chunks": "streaming.row.value.progress3",
};

function translateRowLabel(label: string) {
  const key = rowLabelKeys[label];
  return key ? t(key) : label;
}

function translateRowValue(value: string) {
  const key = rowValueKeys[value];
  return key ? t(key) : value;
}

const chunks = ref<Record<string, StreamChunk>>({});
const streaming = ref(false);
const errorState = ref<{ message?: string } | null>(null);
const streamRequestId = ref<string | null>(null);
let activeController: AbortController | null = null;

async function startStream() {
  activeController?.abort();
  const controller = new AbortController();
  activeController = controller;

  chunks.value = {};
  errorState.value = null;
  streamRequestId.value = null;
  streaming.value = true;

  try {
    const res = await fetch("/api/stream", {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok || !res.body) {
      throw new Error(`HTTP ${res.status}`);
    }
    streamRequestId.value = res.headers.get("x-demo-request-id");

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const parsed = JSON.parse(trimmed) as StreamChunk;
        chunks.value = { ...chunks.value, [parsed.stageNumber]: parsed };
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return;
    }
    errorState.value = {
      message: err instanceof Error ? err.message : undefined,
    };
  } finally {
    if (activeController === controller) {
      streaming.value = false;
    }
  }
}

onMounted(() => {
  startStream();
});

onUnmounted(() => {
  activeController?.abort();
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
            {{ t("streaming.badge") }}
          </span>
          <span class="font-mono text-xs text-[var(--ink-muted)]">
            GET /api/stream · Nitro sendStream(ReadableStream)
          </span>
        </div>

        <button
          type="button"
          :disabled="streaming"
          class="inline-flex cursor-pointer items-center rounded-sm bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          @click="startStream"
        >
          {{ streaming ? t("streaming.buttonStreaming") : t("streaming.buttonReplay") }}
        </button>
      </div>

      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("streaming.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("streaming.desc.beforeTime") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-xs">
          {{ shell?.shellRenderedAt }}
        </code>{{ t("streaming.desc.afterTime") }}
        <span v-if="streamRequestId" class="font-mono text-xs text-[var(--ink-muted)]">
          {{ t("streaming.streamId", { id: streamRequestId }) }}
        </span>
      </p>
    </header>

    <p v-if="errorState" class="rounded-sm border border-red-200 bg-red-50 px-4 py-3 font-mono text-xs text-red-700">
      {{
        t("streaming.errorBanner", {
          message: errorState.message || t("streaming.errorFallback"),
        })
      }}
    </p>

    <div class="space-y-4">
      <template v-for="stage in expectedStages" :key="stage.stageNumber">
        <div
          v-if="chunks[stage.stageNumber]"
          class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <div class="flex items-center gap-2.5">
              <span class="font-mono text-xs font-semibold text-emerald-700">
                {{ stage.stageNumber }}
              </span>
              <h2 class="m-0 text-sm font-semibold text-[var(--ink)]">
                {{ t(stage.titleKey) }}
              </h2>
            </div>
            <div class="flex items-center gap-3 font-mono text-xs">
              <span class="text-[var(--ink-muted)]">
                {{ chunks[stage.stageNumber]?.completedAt }}
              </span>
              <span class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
                +{{ chunks[stage.stageNumber]?.elapsedMs }} ms
              </span>
            </div>
          </div>

          <dl class="mt-4 mb-0 grid gap-3 sm:grid-cols-3">
            <div
              v-for="row in chunks[stage.stageNumber]?.rows ?? []"
              :key="row.label"
            >
              <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {{ translateRowLabel(row.label) }}
              </dt>
              <dd class="m-0 mt-1 font-mono text-xs font-medium text-[var(--ink)]">
                {{ translateRowValue(row.value) }}
              </dd>
            </div>
          </dl>
        </div>

        <div
          v-else
          class="rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-5"
        >
          <div class="flex items-center justify-between gap-2 pb-3">
            <div class="flex items-center gap-2.5">
              <span class="font-mono text-xs text-[var(--ink-muted)]">
                {{ stage.stageNumber }}
              </span>
              <span class="text-sm font-medium text-[var(--ink-secondary)]">
                {{ t(stage.titleKey) }}
              </span>
            </div>
            <span class="font-mono text-xs text-[var(--ink-muted)]">
              {{ t("streaming.waiting", { ms: stage.expectedMs }) }}
            </span>
          </div>
          <div class="mt-2 grid gap-3 sm:grid-cols-3">
            <div class="skeleton-bar h-8 rounded-xs" />
            <div class="skeleton-bar h-8 rounded-xs" />
            <div class="skeleton-bar h-8 rounded-xs" />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
