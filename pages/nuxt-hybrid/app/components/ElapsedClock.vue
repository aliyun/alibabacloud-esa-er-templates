<script setup lang="ts">
interface EsaIsrProbeResultDetail {
  path: string;
  age: number | null;
  sampledAt: number;
  generationId: string | null;
  generatedAt: string | null;
  cacheStatus: string | null;
}

const props = defineProps<{
  generatedAt: string;
  generationId?: string;
  revalidateSeconds?: number;
}>();

const { locale, t } = useLocale();
const isZh = computed(() => locale.value === "zh");

const nowMs = ref<number | null>(null);
const perfNow = ref<number | null>(null);
const probe = ref<EsaIsrProbeResultDetail | null>(null);
const pageGenId = ref<string | null>(props.generationId ?? null);

let timer: ReturnType<typeof setInterval> | null = null;

function updateTick() {
  nowMs.value = Date.now();
  perfNow.value = performance.now();
}

function syncDomAndCache() {
  if (!props.revalidateSeconds) {
    probe.value = null;
    return;
  }
  pageGenId.value =
    props.generationId ??
    document
      .querySelector("[data-isr-generation-id]")
      ?.getAttribute("data-isr-generation-id") ??
    null;

  const cached = (
    window as Window & { __esaLastIsrProbeResult?: EsaIsrProbeResultDetail }
  ).__esaLastIsrProbeResult;
  if (
    cached &&
    cached.path === window.location.pathname &&
    performance.now() - cached.sampledAt < 5000
  ) {
    probe.value = cached;
  } else {
    probe.value = null;
  }
}

function onProbeResult(event: Event) {
  const detail = (event as CustomEvent<EsaIsrProbeResultDetail>).detail;
  if (!detail || detail.path !== window.location.pathname) return;
  probe.value = detail;
  updateTick();
}

onMounted(() => {
  updateTick();
  syncDomAndCache();
  timer = setInterval(updateTick, 500);
  if (props.revalidateSeconds) {
    window.addEventListener("esa-isr-probe-result", onProbeResult);
  }
});

watch(
  () => [props.generatedAt, props.generationId, props.revalidateSeconds],
  () => {
    if (import.meta.client) {
      syncDomAndCache();
    }
  },
  { flush: "post" }
);

onUnmounted(() => {
  if (timer) clearInterval(timer);
  window.removeEventListener("esa-isr-probe-result", onProbeResult);
});

const originElapsed = computed(() => {
  if (nowMs.value === null) return null;
  const generatedMs = Date.parse(props.generatedAt);
  if (Number.isNaN(generatedMs)) return null;
  return Math.max(0, Math.floor((nowMs.value - generatedMs) / 1000));
});

const l1LiveAge = computed(() => {
  if (
    !props.revalidateSeconds ||
    perfNow.value === null ||
    !probe.value ||
    probe.value.age === null
  ) {
    return null;
  }
  return (
    probe.value.age +
    Math.max(0, Math.floor((perfNow.value - probe.value.sampledAt) / 1000))
  );
});

const snapshotSuperseded = computed(() =>
  Boolean(
    props.revalidateSeconds &&
      probe.value &&
      pageGenId.value &&
      probe.value.generationId &&
      pageGenId.value !== probe.value.generationId
  )
);

const syncedWithL1 = computed(() =>
  Boolean(
    props.revalidateSeconds &&
      !snapshotSuperseded.value &&
      l1LiveAge.value !== null
  )
);

const activeAge = computed(() =>
  syncedWithL1.value ? l1LiveAge.value : originElapsed.value
);

const progress = computed(() => {
  if (!props.revalidateSeconds) return null;
  if (snapshotSuperseded.value) return 100;
  if (activeAge.value === null) return 0;
  return Math.min(
    100,
    Math.round((activeAge.value / props.revalidateSeconds) * 100)
  );
});

const isStale = computed(
  () =>
    props.revalidateSeconds !== undefined &&
    (snapshotSuperseded.value ||
      (activeAge.value !== null && activeAge.value >= props.revalidateSeconds))
);

const sourceBadge = computed(() => {
  if (!props.revalidateSeconds) return null;
  if (snapshotSuperseded.value) {
    return {
      text: isZh.value ? "L1 快照已更新" : "L1 Snapshot Updated",
      cls: "border-amber-300 bg-amber-50 text-amber-800",
    };
  }
  if (syncedWithL1.value) {
    return {
      text: isZh.value ? "已对齐 L1 Age" : "Synced with L1 Age",
      cls: "border-emerald-200 bg-emerald-50 text-emerald-800",
    };
  }
  if (probe.value) {
    return {
      text: isZh.value
        ? "本地时钟估算（无 L1 Age 头）"
        : "Local Clock Est. (no L1 Age)",
      cls: "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]",
    };
  }
  return {
    text: isZh.value ? "正在对齐 L1 Age…" : "Syncing L1 Age…",
    cls: "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]",
  };
});

const primaryLabel = computed(() => {
  if (!props.revalidateSeconds) return t("clock.ageLabel");
  if (syncedWithL1.value) {
    return isZh.value ? "L1 缓存年龄（Age）" : "L1 Cache Age";
  }
  return isZh.value
    ? "源站快照耗时（本地估算）"
    : "Origin Snapshot (Local Est.)";
});

const supersededMessage = computed(() => {
  const genId = probe.value?.generationId;
  if (!genId) return "";
  const ageSuffixEn = l1LiveAge.value !== null ? ` (Age ${l1LiveAge.value}s)` : "";
  const ageSuffixZh =
    l1LiveAge.value !== null ? `（Age ${l1LiveAge.value}s）` : "";
  return isZh.value
    ? `L1 已切换为新快照 ${genId}${ageSuffixZh} — 刷新页面查看`
    : `L1 now serves newer snapshot ${genId}${ageSuffixEn} — reload page to view`;
});
</script>

<template>
  <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("clock.title") }}
        </span>
        <span
          v-if="sourceBadge"
          class="rounded-xs border px-1.5 py-0.5 font-mono text-[10px] font-medium"
          :class="sourceBadge.cls"
        >
          {{ sourceBadge.text }}
        </span>
      </div>
      <span class="font-mono text-xs text-[var(--ink-secondary)]">
        {{ nowMs !== null ? new Date(nowMs).toISOString() : t("clock.syncing") }}
      </span>
    </div>

    <div class="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
      <div>
        <div class="text-xs text-[var(--ink-muted)]">{{ primaryLabel }}</div>
        <div class="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
          {{ activeAge !== null ? `${activeAge}s` : "--" }}
        </div>
      </div>

      <div v-if="revalidateSeconds !== undefined">
        <div class="text-xs text-[var(--ink-muted)]">{{ t("clock.windowLabel") }}</div>
        <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
          <template v-if="snapshotSuperseded && probe?.generationId">
            {{ supersededMessage }}
          </template>
          <template v-else-if="activeAge !== null">
            {{
              isStale
                ? t("clock.expired", { elapsed: activeAge, total: revalidateSeconds })
                : t("clock.fresh", { elapsed: activeAge, total: revalidateSeconds })
            }}
          </template>
          <template v-else>{{ revalidateSeconds }}s</template>
        </div>
      </div>

      <div v-if="syncedWithL1 && originElapsed !== null">
        <div class="text-xs text-[var(--ink-muted)]">
          {{ isZh ? "源站快照耗时（本地估算）" : "Origin Snapshot (Local Est.)" }}
        </div>
        <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-secondary)]">
          {{ `${originElapsed}s` }}
        </div>
      </div>
    </div>

    <div v-if="progress !== null" class="mt-4">
      <div class="h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
        <div
          class="h-full transition-all duration-500"
          :class="isStale ? 'bg-amber-600' : 'bg-[var(--accent)]'"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>
  </div>
</template>
