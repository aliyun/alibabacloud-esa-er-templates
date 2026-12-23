"use client";

import { useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleProvider";

interface ResponseRecord {
  id: number;
  method: "GET" | "POST";
  url: string;
  status: number;
  latencyMs: number;
  headers: Record<string, string>;
  body: string;
  isNetworkFallback?: boolean;
  at: string;
}

const DEFAULT_ECHO_BODY = JSON.stringify(
  {
    message: "hello from client",
    count: 1,
    modes: ["ssg", "isr", "ssr", "streaming"],
  },
  null,
  2
);

export function ApiWorkbench() {
  const { t } = useLocale();
  const [label, setLabel] = useState("edge-probe");
  const [echoPayload, setEchoPayload] = useState(DEFAULT_ECHO_BODY);
  const [busy, setBusy] = useState<"GET" | "POST" | null>(null);
  const [active, setActive] = useState<ResponseRecord | null>(null);
  const [history, setHistory] = useState<ResponseRecord[]>([]);
  const nextRecordId = useRef(1);

  async function executeRequest(method: "GET" | "POST") {
    const id = nextRecordId.current++;
    setBusy(method);
    const start = performance.now();
    const url =
      method === "GET"
        ? `/api/time?label=${encodeURIComponent(label.trim() || "default")}`
        : "/api/echo";

    try {
      const res = await fetch(url, {
        method,
        cache: "no-store",
        headers:
          method === "POST"
            ? { "Content-Type": "application/json" }
            : undefined,
        body: method === "POST" ? echoPayload : undefined,
      });

      const latencyMs = Math.round(performance.now() - start);
      const rawText = await res.text();
      let formatted = rawText;
      try {
        formatted = JSON.stringify(JSON.parse(rawText), null, 2);
      } catch {
        // Keep raw text when response is not JSON.
      }

      const record: ResponseRecord = {
        id,
        method,
        url,
        status: res.status,
        latencyMs,
        headers: {
          "content-type": res.headers.get("content-type") ?? "-",
          "cache-control": res.headers.get("cache-control") ?? "-",
          "x-demo-request-id": res.headers.get("x-demo-request-id") ?? "-",
        },
        body: formatted,
        at: new Date().toISOString().slice(11, 19),
      };

      setActive(record);
      setHistory((prev) => [record, ...prev].slice(0, 6));
    } catch (err) {
      const isError = err instanceof Error;
      const record: ResponseRecord = {
        id,
        method,
        url,
        status: 0,
        latencyMs: Math.round(performance.now() - start),
        headers: {},
        body: isError ? err.message : "",
        isNetworkFallback: !isError,
        at: new Date().toISOString().slice(11, 19),
      };
      setActive(record);
      setHistory((prev) => [record, ...prev].slice(0, 6));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              GET /api/time
            </span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              {t("api.get.tag")}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t("api.get.description")}
          </p>

          <label className="mt-4 block">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              {t("api.get.label")}
            </span>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              placeholder="edge-probe"
            />
          </label>

          <button
            type="button"
            onClick={() => executeRequest("GET")}
            disabled={busy !== null}
            className="mt-4 inline-flex cursor-pointer items-center rounded-sm bg-[var(--ink)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
          >
            {busy === "GET" ? t("api.get.button.busy") : t("api.get.button.idle")}
          </button>
        </div>

        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-emerald-700">
              POST /api/echo
            </span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              {t("api.post.tag")}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {t("api.post.description")}
          </p>

          <label className="mt-4 block">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              {t("api.post.label")}
            </span>
            <textarea
              rows={5}
              value={echoPayload}
              onChange={(e) => setEchoPayload(e.target.value)}
              className="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </label>

          <button
            type="button"
            onClick={() => executeRequest("POST")}
            disabled={busy !== null}
            className="mt-3 inline-flex cursor-pointer items-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {busy === "POST"
              ? t("api.post.button.busy")
              : t("api.post.button.idle")}
          </button>
        </div>
      </div>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t("api.inspector.heading")}
          </h2>
          {active && (
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span
                className={`rounded-xs px-2 py-0.5 font-semibold ${
                  active.status >= 200 && active.status < 300
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-red-50 text-red-700"
                }`}
              >
                HTTP {active.status || "ERR"}
              </span>
              <span className="text-[var(--ink-secondary)]">
                {active.method} {active.url}
              </span>
              <span className="text-[var(--ink-muted)]">{active.latencyMs} ms</span>
            </div>
          )}
        </div>

        {active ? (
          <div className="p-5 space-y-4">
            <dl className="grid gap-3 border-b border-[var(--border)] pb-4 sm:grid-cols-3">
              {Object.entries(active.headers).map(([key, val]) => (
                <div key={key}>
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {key}
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-xs text-[var(--ink)]">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
            <pre className="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
              {active.isNetworkFallback ? t("api.networkError") : active.body}
            </pre>
          </div>
        ) : (
          <div className="px-5 py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
            {t("api.inspector.empty")}
          </div>
        )}
      </section>

      {history.length > 0 && (
        <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] px-5 py-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t("api.history.heading")}
            </h2>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                className="flex w-full cursor-pointer items-center justify-between px-5 py-2.5 text-left font-mono text-xs transition-colors hover:bg-[var(--bg)]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[var(--ink-muted)]">{item.at}</span>
                  <span className="font-semibold text-[var(--ink)]">
                    {item.method}
                  </span>
                  <span className="text-[var(--ink-secondary)]">{item.url}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span>{item.status}</span>
                  <span className="text-[var(--ink-muted)]">{item.latencyMs} ms</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
