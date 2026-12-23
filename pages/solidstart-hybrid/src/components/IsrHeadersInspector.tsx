import { createSignal, For, onCleanup, onMount, Show } from 'solid-js';
import { useLocale } from '../locale';

const PRIMARY_CACHE_HEADERS = [
  'x-esa-cache',
  'x-site-cache-status',
  'age',
  'cache-control',
  'cdn-cache-control',
  'cache-tag',
  'etag',
  'vary',
  'date',
] as const;

interface ProbeRecord {
  id: number;
  probedAt: string;
  status: number;
  latencyMs: number;
  generationId: string | null;
  generatedAt: string | null;
  headers: Array<{ name: string; value: string | null }>;
  esaCache: string | null;
  age: string | null;
  cacheControl: string | null;
}

export function IsrHeadersInspector(props: { targetPath?: string }) {
  const { t } = useLocale();
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  const [records, setRecords] = createSignal<ProbeRecord[]>([]);
  let seq = 0;

  async function runProbe() {
    setLoading(true);
    setError(null);
    const start = performance.now();
    try {
      const path = props.targetPath ?? window.location.pathname;
      const target = path === window.location.pathname ? path + window.location.search : path;
      const res = await fetch(target, {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        headers: {
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
      const sampledAt = performance.now();
      const html = await res.text();
      const latencyMs = Math.round(performance.now() - start);
      const seen = new Set<string>(PRIMARY_CACHE_HEADERS);
      const headers: Array<{ name: string; value: string | null }> = PRIMARY_CACHE_HEADERS.map((name) => ({
        name,
        value: res.headers.get(name),
      }));
      const extraPattern = /^(?:x-esa-|x-site-cache|x-swift-|ali-swift-|x-cache|server-timing$|last-modified$|expires$|pragma$)/i;
      const extras: Array<{ name: string; value: string | null }> = [];
      res.headers.forEach((value, name) => {
        const lower = name.toLowerCase();
        if (!seen.has(lower) && extraPattern.test(lower)) {
          seen.add(lower);
          extras.push({ name: lower, value });
        }
      });
      extras.sort((a, b) => a.name.localeCompare(b.name));
      headers.push(...extras);
      const generationId = html.match(/data-isr-generation-id="([^"]+)"/)?.[1] ?? null;
      const generatedAt = html.match(/data-isr-generated-at="([^"]+)"/)?.[1] ?? null;
      const rawAge = res.headers.get('age');
      const parsedAge =
        rawAge !== null && /^\d+$/.test(rawAge.trim())
          ? Number.parseInt(rawAge.trim(), 10)
          : null;
      const cacheStatus =
        [res.headers.get('x-site-cache-status'), res.headers.get('x-esa-cache')]
          .filter(Boolean)
          .join(' / ') || null;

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
      window.dispatchEvent(new CustomEvent('esa-isr-probe-result', { detail: probeResult }));

      seq += 1;
      const rec: ProbeRecord = {
        id: seq,
        probedAt: new Date().toISOString(),
        status: res.status,
        latencyMs,
        generationId,
        generatedAt,
        headers,
        esaCache: cacheStatus,
        age: rawAge,
        cacheControl: res.headers.get('cache-control'),
      };
      console.log(`[ESA ISR #${rec.id}] GET ${target}`, rec);
      setRecords((prev) => [rec, ...prev].slice(0, 10));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Probe failed');
    } finally {
      setLoading(false);
    }
  }

  onMount(() => {
    void runProbe();
    const onProbe = () => void runProbe();
    window.addEventListener('esa-isr-probe', onProbe);
    onCleanup(() => window.removeEventListener('esa-isr-probe', onProbe));
  });

  const latest = () => records()[0] ?? null;

  return (
    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
        <div>
          <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('Live Cache Response Headers Inspector', '实时缓存响应头探测器')}
          </h2>
          <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
            {t(
              `Sends a same-origin GET request to ${props.targetPath ?? 'this route'} (no-store).`,
              `向 ${props.targetPath ?? '当前路由'} 发起同源 GET 请求（no-store）。`
            )}
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            disabled={loading()}
            onClick={() => void runProbe()}
            class="cursor-pointer rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {loading() ? t('Probing...', '探测中...') : t('Probe Headers', '探测响应头')}
          </button>
          <Show when={records().length > 0}>
            <button
              type="button"
              onClick={() => {
                seq = 0;
                setRecords([]);
              }}
              class="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)]"
            >
              {t('Clear', '清空')}
            </button>
          </Show>
        </div>
      </div>

      <Show when={error()}>
        <div class="border-b border-red-200 bg-red-50 px-5 py-2.5 font-mono text-xs text-red-700">
          {error()}
        </div>
      </Show>

      <Show when={latest()}>
        {(rec) => (
          <div class="divide-y divide-[var(--border)]">
            <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 bg-[var(--surface-subtle)] px-5 py-2.5 font-mono text-xs text-[var(--ink-secondary)]">
              <span>
                <strong class="text-[var(--ink)]">#{rec().id}</strong> · HTTP {rec().status}
              </span>
              <span>{rec().latencyMs} ms</span>
              <Show when={rec().generationId}>
                <span>
                  Snapshot: <strong class="text-[var(--accent)]">{rec().generationId}</strong>
                </span>
              </Show>
              <Show when={rec().generatedAt}>
                <span>{rec().generatedAt}</span>
              </Show>
            </div>
            <For each={rec().headers}>
              {(row) => (
                <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
                  <div class="font-mono text-xs font-medium text-[var(--ink-muted)] sm:col-span-3">
                    {row.name}
                  </div>
                  <div
                    class={`break-all font-mono text-xs sm:col-span-9 ${
                      row.value !== null ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]/70'
                    }`}
                  >
                    {row.value ?? t('(not present)', '(未返回)')}
                  </div>
                </div>
              )}
            </For>
          </div>
        )}
      </Show>

      <Show when={records().length > 0}>
        <div class="border-t border-[var(--border)] px-5 py-3.5">
          <div class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t(`Probe History (${records().length})`, `探测历史（${records().length}）`)}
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
                <For each={records()}>
                  {(rec) => (
                    <tr>
                      <td class="py-1.5 pr-3 font-semibold text-[var(--ink)]">#{rec.id}</td>
                      <td class="whitespace-nowrap py-1.5 pr-3">{rec.probedAt.slice(11, 23)}</td>
                      <td class="whitespace-nowrap py-1.5 pr-3 font-semibold text-[var(--accent)]">
                        {rec.generationId ?? '--'}
                      </td>
                      <td class="whitespace-nowrap py-1.5 pr-3">{rec.esaCache ?? '--'}</td>
                      <td class="whitespace-nowrap py-1.5 pr-3">{rec.age ?? '--'}</td>
                      <td class="max-w-xs truncate py-1.5 pr-3">{rec.cacheControl ?? '--'}</td>
                      <td class="whitespace-nowrap py-1.5 text-right">{rec.latencyMs} ms</td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </div>
      </Show>
    </section>
  );
}
