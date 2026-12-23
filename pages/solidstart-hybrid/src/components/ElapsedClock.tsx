import { createEffect, createSignal, onCleanup, onMount, Show } from 'solid-js';
import { useLocale } from '../locale';

export interface EsaIsrProbeResultDetail {
  path: string;
  age: number | null;
  sampledAt: number;
  generationId: string | null;
  generatedAt: string | null;
  cacheStatus: string | null;
}

declare global {
  interface Window {
    __esaLastIsrProbeResult?: EsaIsrProbeResultDetail;
  }
}

export function ElapsedClock(props: {
  generatedAt: string;
  generationId?: string;
  ttlSeconds?: number;
}) {
  const { t } = useLocale();
  const [tick, setTick] = createSignal<{ nowMs: number; perfNow: number } | null>(null);
  const [probe, setProbe] = createSignal<EsaIsrProbeResultDetail | null>(null);
  const [pageGenId, setPageGenId] = createSignal<string | null>(props.generationId ?? null);

  onMount(() => {
    const updateTick = () => setTick({ nowMs: Date.now(), perfNow: performance.now() });
    updateTick();
    const id = window.setInterval(updateTick, 500);
    onCleanup(() => window.clearInterval(id));
  });

  createEffect(() => {
    const ttl = props.ttlSeconds;
    const genProp = props.generationId;
    // Track generatedAt so route/data changes re-sync probe state.
    void props.generatedAt;

    if (!ttl) {
      setProbe(null);
      return;
    }

    const domGenId =
      genProp ??
      document.querySelector('[data-isr-generation-id]')?.getAttribute('data-isr-generation-id') ??
      null;
    setPageGenId(domGenId);

    const currentPath = window.location.pathname;
    const cached = window.__esaLastIsrProbeResult;
    if (cached && cached.path === currentPath && performance.now() - cached.sampledAt < 5000) {
      setProbe(cached);
    } else {
      setProbe(null);
    }

    const onProbeResult = (event: Event) => {
      const detail = (event as CustomEvent<EsaIsrProbeResultDetail>).detail;
      if (!detail || detail.path !== window.location.pathname) return;
      setProbe(detail);
      setTick({ nowMs: Date.now(), perfNow: performance.now() });
    };

    window.addEventListener('esa-isr-probe-result', onProbeResult);
    onCleanup(() => window.removeEventListener('esa-isr-probe-result', onProbeResult));
  });

  const originElapsed = () => {
    const cur = tick();
    const g = Date.parse(props.generatedAt);
    if (cur === null || Number.isNaN(g)) return null;
    return Math.max(0, Math.floor((cur.nowMs - g) / 1000));
  };

  const l1LiveAge = () => {
    const cur = tick();
    const p = probe();
    if (!props.ttlSeconds || cur === null || !p || p.age === null) return null;
    return p.age + Math.max(0, Math.floor((cur.perfNow - p.sampledAt) / 1000));
  };

  const snapshotSuperseded = () => {
    const p = probe();
    const gid = pageGenId();
    return Boolean(props.ttlSeconds && p && gid && p.generationId && gid !== p.generationId);
  };

  const syncedWithL1 = () => Boolean(props.ttlSeconds && !snapshotSuperseded() && l1LiveAge() !== null);

  const activeAge = () => (syncedWithL1() ? l1LiveAge() : originElapsed());

  const pct = () => {
    if (!props.ttlSeconds) return 0;
    if (snapshotSuperseded()) return 100;
    const a = activeAge();
    if (a === null) return 0;
    return Math.min(100, Math.round((a / props.ttlSeconds) * 100));
  };

  const isExpired = () => {
    if (!props.ttlSeconds) return false;
    if (snapshotSuperseded()) return true;
    const a = activeAge();
    return a !== null && a >= props.ttlSeconds;
  };

  const sourceBadge = () => {
    if (!props.ttlSeconds) return null;
    if (snapshotSuperseded()) {
      return {
        text: t('L1 Snapshot Updated', 'L1 快照已更新'),
        cls: 'border-amber-300 bg-amber-50 text-amber-800',
      };
    }
    if (syncedWithL1()) {
      return {
        text: t('Synced with L1 Age', '已对齐 L1 Age'),
        cls: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      };
    }
    if (probe()) {
      return {
        text: t('Local Clock Est. (no L1 Age)', '本地时钟估算（无 L1 Age 头）'),
        cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
      };
    }
    return {
      text: t('Syncing L1 Age…', '正在对齐 L1 Age…'),
      cls: 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]',
    };
  };

  const primaryLabel = () => {
    if (!props.ttlSeconds) return t('Snapshot Age', '快照已生成');
    return syncedWithL1()
      ? t('L1 Cache Age', 'L1 缓存年龄（Age）')
      : t('Origin Snapshot (Local Est.)', '源站快照耗时（本地估算）');
  };

  return (
    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            {t('Browser Clock vs. Server Snapshot', '浏览器时钟与服务端快照对比')}
          </span>
          <Show when={sourceBadge()}>
            {(badge) => (
              <span
                class={`rounded-xs border px-1.5 py-0.5 font-mono text-[10px] font-medium ${badge().cls}`}
              >
                {badge().text}
              </span>
            )}
          </Show>
        </div>
        <span class="font-mono text-xs text-[var(--ink-secondary)]">
          {tick() !== null ? new Date(tick()!.nowMs).toISOString() : t('Synchronizing...', '同步中...')}
        </span>
      </div>
      <div class="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <div>
          <div class="text-xs text-[var(--ink-muted)]">{primaryLabel()}</div>
          <div class="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
            {activeAge() !== null ? `${activeAge()}s` : '--'}
          </div>
        </div>
        <Show when={props.ttlSeconds !== undefined}>
          <div>
            <div class="text-xs text-[var(--ink-muted)]">{t('Cache Window', '缓存窗口')}</div>
            <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
              {snapshotSuperseded() && probe()?.generationId
                ? t(
                    `L1 now serves newer snapshot ${probe()!.generationId}${l1LiveAge() !== null ? ` (Age ${l1LiveAge()}s)` : ''} — reload page to view`,
                    `L1 已切换为新快照 ${probe()!.generationId}${l1LiveAge() !== null ? `（Age ${l1LiveAge()}s）` : ''} — 刷新页面查看`
                  )
                : activeAge() === null
                  ? t(`${props.ttlSeconds}s window`, `${props.ttlSeconds} 秒窗口`)
                  : isExpired()
                    ? t(
                        `Expired (${activeAge()}s / ${props.ttlSeconds}s) — reload to regenerate`,
                        `已过期（${activeAge()}s / ${props.ttlSeconds}s）— 刷新触发后台再生`
                      )
                    : t(
                        `Fresh (${activeAge()}s / ${props.ttlSeconds}s)`,
                        `有效期内（${activeAge()}s / ${props.ttlSeconds}s）`
                      )}
            </div>
          </div>
        </Show>
        <Show when={syncedWithL1() && originElapsed() !== null}>
          <div>
            <div class="text-xs text-[var(--ink-muted)]">
              {t('Origin Snapshot (Local Est.)', '源站快照耗时（本地估算）')}
            </div>
            <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink-secondary)]">
              {`${originElapsed()}s`}
            </div>
          </div>
        </Show>
      </div>
      <Show when={props.ttlSeconds !== undefined}>
        <div class="mt-4 h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
          <div
            class={`h-full transition-all duration-500 ${
              isExpired() ? 'bg-amber-600' : 'bg-[var(--accent)]'
            }`}
            style={{ width: `${pct()}%` }}
          />
        </div>
      </Show>
    </section>
  );
}
