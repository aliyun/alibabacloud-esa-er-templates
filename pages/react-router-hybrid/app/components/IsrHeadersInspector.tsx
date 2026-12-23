import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleProvider';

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
  'server-timing',
] as const;

const EXTRA_HEADER_PATTERN =
  /^(?:x-esa-|x-site-cache|x-swift-|ali-swift-|x-cache|last-modified$|expires$|pragma$)/i;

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
  esaCache: string | null;
  age: string | null;
  cdnCacheControl: string | null;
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

export function IsrHeadersInspector() {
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
      const target = window.location.pathname + window.location.search;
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
      const headers = collectCacheHeaders(res.headers);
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
        path: window.location.pathname,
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
      const record: ProbeRecord = {
        id: seqRef.current,
        probedAt: new Date().toISOString(),
        status: res.status,
        latencyMs,
        generationId,
        generatedAt,
        headers,
        esaCache: cacheStatus,
        age: rawAge,
        cdnCacheControl: res.headers.get('cdn-cache-control'),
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

      setRecords((prev) => [record, ...prev].slice(0, 10));
    } catch (err) {
      setError(err instanceof Error ? err.message : t('isr.inspectorError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void runProbe();
  }, [runProbe]);

  useEffect(() => {
    const onProbe = () => {
      void runProbe();
    };
    window.addEventListener('esa-isr-probe', onProbe);
    return () => window.removeEventListener('esa-isr-probe', onProbe);
  }, [runProbe]);

  const latest = records[0] ?? null;

  return (
    <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
        <div>
          <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.inspectorHeading')}
          </h2>
          <p className="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
            {t('isr.inspectorSubtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => void runProbe()}
            className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {loading ? t('isr.inspectorProbing') : t('isr.inspectorProbeButton')}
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
              {t('isr.inspectorClear')}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="border-b border-red-200 bg-red-50 px-5 py-2.5 font-mono text-xs text-red-700">
          {error}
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
                {t('isr.inspectorSnapshotId')}:{' '}
                <strong className="text-[var(--accent)]">{latest.generationId}</strong>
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
                {row.value ?? t('isr.inspectorNotPresent')}
              </div>
            </div>
          ))}
        </div>
      )}

      {records.length > 0 && (
        <div className="border-t border-[var(--border)] px-5 py-3.5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('isr.inspectorHistoryHeading', { count: records.length })}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-[11px]">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="py-1.5 pr-3">#</th>
                  <th className="py-1.5 pr-3">UTC</th>
                  <th className="py-1.5 pr-3">Snapshot</th>
                  <th className="py-1.5 pr-3">Cache (L1 / L2)</th>
                  <th className="py-1.5 pr-3">Age</th>
                  <th className="py-1.5 pr-3">CDN-Cache-Control</th>
                  <th className="py-1.5 text-right">RTT</th>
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
                    <td className="max-w-xs truncate py-1.5 pr-3">
                      {rec.cdnCacheControl ?? '--'}
                    </td>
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
