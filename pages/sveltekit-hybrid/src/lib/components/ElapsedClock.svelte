<script lang="ts">
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { MessageKey } from '$lib/i18n/messages';

  interface EsaIsrProbeResultDetail {
    path: string;
    age: number | null;
    sampledAt: number;
    generationId: string | null;
    generatedAt: string | null;
    cacheStatus: string | null;
  }

  interface Props {
    generatedAt: string;
    generationId?: string;
    headingKey: MessageKey;
    elapsedLabelKey: MessageKey;
    stateLabelKey: MessageKey;
    ttlSeconds?: number;
    staticStateKey?: MessageKey;
  }

  let {
    generatedAt,
    generationId,
    headingKey,
    elapsedLabelKey,
    stateLabelKey,
    ttlSeconds,
    staticStateKey,
  }: Props = $props();

  let nowMs = $state<number | null>(null);
  let perfNow = $state<number | null>(null);
  let probe = $state<EsaIsrProbeResultDetail | null>(null);
  let pageGenId = $state<string | null>(null);

  $effect(() => {
    const updateTick = () => {
      nowMs = Date.now();
      perfNow = performance.now();
    };
    updateTick();
    const id = window.setInterval(updateTick, 500);
    return () => window.clearInterval(id);
  });

  $effect(() => {
    // Track prop changes across SPA navigations.
    void generatedAt;
    const ttl = ttlSeconds;
    const genProp = generationId;

    if (!ttl) {
      probe = null;
      return;
    }

    pageGenId =
      genProp ??
      document.querySelector('[data-isr-generation-id]')?.getAttribute('data-isr-generation-id') ??
      null;

    const cached = (
      window as Window & { __esaLastIsrProbeResult?: EsaIsrProbeResultDetail }
    ).__esaLastIsrProbeResult;
    if (
      cached &&
      cached.path === window.location.pathname &&
      performance.now() - cached.sampledAt < 5000
    ) {
      probe = cached;
    } else {
      probe = null;
    }

    const onProbeResult = (event: Event) => {
      const detail = (event as CustomEvent<EsaIsrProbeResultDetail>).detail;
      if (!detail || detail.path !== window.location.pathname) return;
      probe = detail;
      nowMs = Date.now();
      perfNow = performance.now();
    };

    window.addEventListener('esa-isr-probe-result', onProbeResult);
    return () => window.removeEventListener('esa-isr-probe-result', onProbeResult);
  });

  const isZh = $derived(i18n.current === 'zh');
  const generatedMs = $derived(Date.parse(generatedAt));
  const originElapsed = $derived(
    nowMs !== null && !Number.isNaN(generatedMs)
      ? Math.max(0, Math.floor((nowMs - generatedMs) / 1000))
      : null
  );
  const l1LiveAge = $derived(
    ttlSeconds && perfNow !== null && probe && probe.age !== null
      ? probe.age + Math.max(0, Math.floor((perfNow - probe.sampledAt) / 1000))
      : null
  );
  const snapshotSuperseded = $derived(
    Boolean(ttlSeconds && probe && pageGenId && probe.generationId && pageGenId !== probe.generationId)
  );
  const syncedWithL1 = $derived(
    Boolean(ttlSeconds && !snapshotSuperseded && l1LiveAge !== null)
  );
  const activeAge = $derived(syncedWithL1 ? l1LiveAge : originElapsed);
  const progressPct = $derived(
    ttlSeconds
      ? snapshotSuperseded
        ? 100
        : activeAge !== null
          ? Math.min(100, Math.round((activeAge / ttlSeconds) * 100))
          : 0
      : 0
  );
  const isExpired = $derived(
    Boolean(ttlSeconds && (snapshotSuperseded || (activeAge !== null && activeAge >= ttlSeconds)))
  );

  const sourceBadge = $derived.by(() => {
    if (!ttlSeconds) return null;
    if (snapshotSuperseded) {
      return {
        text: isZh ? 'L1 快照已更新' : 'L1 Snapshot Updated',
        cls: 'border-amber-300 bg-amber-50 text-amber-800',
      };
    }
    if (syncedWithL1) {
      return {
        text: isZh ? '已对齐 L1 Age' : 'Synced with L1 Age',
        cls: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      };
    }
    if (probe) {
      return {
        text: isZh ? '本地时钟估算（无 L1 Age 头）' : 'Local Clock Est. (no L1 Age)',
        cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
      };
    }
    return {
      text: isZh ? '正在对齐 L1 Age…' : 'Syncing L1 Age…',
      cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
    };
  });

  const primaryLabel = $derived(
    !ttlSeconds
      ? i18n.t(elapsedLabelKey)
      : syncedWithL1
        ? isZh
          ? 'L1 缓存年龄（Age）'
          : 'L1 Cache Age'
        : isZh
          ? '源站快照耗时（本地估算）'
          : 'Origin Snapshot (Local Est.)'
  );
</script>

<section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t(headingKey)}
      </span>
      {#if sourceBadge}
        <span
          class={`rounded-xs border px-1.5 py-0.5 font-mono text-[10px] font-medium ${sourceBadge.cls}`}
        >
          {sourceBadge.text}
        </span>
      {/if}
    </div>
    <span class="font-mono text-xs text-[var(--ink-secondary)]">
      {nowMs !== null ? new Date(nowMs).toISOString() : i18n.t('common.synchronizing')}
    </span>
  </div>

  <div class="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
    <div>
      <div class="text-xs text-[var(--ink-muted)]">{primaryLabel}</div>
      <div class="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
        {activeAge !== null ? i18n.t('common.secondsShort', { seconds: activeAge }) : '--'}
      </div>
    </div>
    <div>
      <div class="text-xs text-[var(--ink-muted)]">{i18n.t(stateLabelKey)}</div>
      <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
        {#if ttlSeconds}
          {#if snapshotSuperseded && probe?.generationId}
            {#if isZh}
              L1 已切换为新快照 {probe.generationId}{l1LiveAge !== null ? `（Age ${l1LiveAge}s）` : ''} — 刷新页面查看
            {:else}
              L1 now serves newer snapshot {probe.generationId}{l1LiveAge !== null ? ` (Age ${l1LiveAge}s)` : ''} — reload page to view
            {/if}
          {:else if activeAge === null}
            {i18n.t('isr.initialWindow')}
          {:else if isExpired}
            {i18n.t('isr.statusExpired', { elapsed: activeAge, ttl: ttlSeconds })}
          {:else}
            {i18n.t('isr.statusFresh', { elapsed: activeAge, ttl: ttlSeconds })}
          {/if}
        {:else if staticStateKey}
          {i18n.t(staticStateKey)}
        {/if}
      </div>
    </div>
    {#if syncedWithL1 && originElapsed !== null}
      <div>
        <div class="text-xs text-[var(--ink-muted)]">
          {isZh ? '源站快照耗时（本地估算）' : 'Origin Snapshot (Local Est.)'}
        </div>
        <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-secondary)]">
          {i18n.t('common.secondsShort', { seconds: originElapsed })}
        </div>
      </div>
    {/if}
  </div>

  {#if ttlSeconds}
    <div class="mt-4 h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
      <div
        class={`h-full transition-all duration-500 ${isExpired ? 'bg-amber-600' : 'bg-[var(--accent)]'}`}
        style={`width: ${progressPct}%`}
      ></div>
    </div>
  {/if}
</section>
