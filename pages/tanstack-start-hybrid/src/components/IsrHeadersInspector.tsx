import { useCallback, useEffect, useRef, useState } from 'react';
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

export function IsrHeadersInspector({ targetPath }: { targetPath?: string } = {}) {
  const { t } = useLocale();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<ProbeRecord[]>([]);
  const seqRef = useRef(0);

  const runProbe = useCallback(async () => {
    setLoading(true);
    setError(null);
    const start = performance.now();
    try {
      const path = targetPath ?? window.location.pathname;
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

      seqRef.current += 1;
      const rec: ProbeRecord = {
        id: seqRef.current,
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
  }, [targetPath]);

  useEffect(() => {
    void runProbe();
    const onProbe = () => void runProbe();
    window.addEventListener('esa-isr-probe', onProbe);
    return () => window.removeEventListener('esa-isr-probe', onProbe);
  }, [runProbe]);

  const latest = records[0] ?? null;

  return (
    <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
        <div>
          <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t("Live Cache Response Headers Inspector", "实时缓存响应头")}
          </h2>
          <p className="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
            {t("Sends a same-origin GET request to ", "向 ")}{targetPath ?? t('this route', '当前路由')}{t(" (no-store).", " 发送同源 GET 请求（no-store）。")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => void runProbe()}
            className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {loading ? t('Probing...', '正在探测…') : t('Probe Headers', '探测响应头')}
          </button>
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => {
                seqRef.current = 0;
                setRecords([]);
              }}
              className="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              {t("Clear", "清空")}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="border-b border-red-200 bg-red-50 px-5 py-2.5 font-mono text-xs text-red-700">
          {error === 'Probe failed' ? t('Probe failed', '探测失败') : error}
        </div>
      )}

      {latest && (
        <div className="divide-y divide-[var(--border)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 bg-[var(--surface-subtle)] px-5 py-2.5 font-mono text-xs text-[var(--ink-secondary)]">
            <span>
              <strong className="text-[var(--ink)]">#{latest.id}</strong> · HTTP {latest.status}
            </span>
            <span>{latest.latencyMs} ms</span>
            {latest.generationId && (
              <span>
                {t("Snapshot: ", "快照： ")}<strong className="text-[var(--accent)]">{latest.generationId}</strong>
              </span>
            )}
            {latest.generatedAt && <span>{latest.generatedAt}</span>}
          </div>
          {latest.headers.map((row) => (
            <div key={row.name} className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
              <div className="font-mono text-xs font-medium text-[var(--ink-muted)] sm:col-span-3">
                {row.name}
              </div>
              <div
                className={`break-all font-mono text-xs sm:col-span-9 ${
                  row.value !== null ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]/70'
                }`}
              >
                {row.value ?? t('(not present)', '（未返回）')}
              </div>
            </div>
          ))}
        </div>
      )}

      {records.length > 0 && (
        <div className="border-t border-[var(--border)] px-5 py-3.5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t(`Probe History (${records.length})`, `探测记录（${records.length}）`)}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-[11px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="py-1.5 pr-3">#</th>
                  <th className="py-1.5 pr-3">UTC</th>
                  <th className="py-1.5 pr-3">{t("Snapshot", "快照")}</th>
                  <th className="py-1.5 pr-3">Cache (L1 / L2)</th>
                  <th className="py-1.5 pr-3">{t("Age", "年龄")}</th>
                  <th className="py-1.5 pr-3">Cache-Control</th>
                  <th className="py-1.5 text-right">{t("RTT", "往返耗时")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
                {records.map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-1.5 pr-3 font-semibold text-[var(--ink)]">#{rec.id}</td>
                    <td className="whitespace-nowrap py-1.5 pr-3">{rec.probedAt.slice(11, 23)}</td>
                    <td className="whitespace-nowrap py-1.5 pr-3 font-semibold text-[var(--accent)]">
                      {rec.generationId ?? '--'}
                    </td>
                    <td className="whitespace-nowrap py-1.5 pr-3">{rec.esaCache ?? '--'}</td>
                    <td className="whitespace-nowrap py-1.5 pr-3">{rec.age ?? '--'}</td>
                    <td className="max-w-xs truncate py-1.5 pr-3">{rec.cacheControl ?? '--'}</td>
                    <td className="whitespace-nowrap py-1.5 text-right">{rec.latencyMs} ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
