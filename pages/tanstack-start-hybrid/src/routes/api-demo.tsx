import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useLocale } from '../locale';

export const Route = createFileRoute('/api-demo')({
  component: ApiDemoPage,
});

function ApiDemoPage() {
  const { t } = useLocale();
  const [message, setMessage] = useState('Hello from TanStack Start on ESA Pages');
  const [output, setOutput] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function callGet() {
    setBusy(true);
    try {
      const res = await fetch('/api/time?label=api-demo', { cache: 'no-store' });
      setOutput(JSON.stringify({ status: res.status, body: await res.json() }, null, 2));
    } finally {
      setBusy(false);
    }
  }

  async function callPost() {
    setBusy(true);
    try {
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      setOutput(JSON.stringify({ status: res.status, body: await res.json() }, null, 2));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <span className="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
          {t("API · Server Routes", "API · 服务端路由")}
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("Server API Endpoints", "服务端 API")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t("Test TanStack Start server routes ", "测试 TanStack Start 服务端路由 ")}<code className="font-mono text-xs">GET /api/time</code>{t(" and", " 和")}{' '}
          <code className="font-mono text-xs">POST /api/echo</code>{t(" with server-side SHA-256 hashing.", " ，并在服务端计算 SHA-256 摘要。")}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="m-0 text-sm font-semibold">GET /api/time</h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">{t("Returns live server UTC time and Node version.", "返回服务器的当前 UTC 时间和 Node.js 版本。")}</p>
          <button
            type="button"
            disabled={busy}
            onClick={() => void callGet()}
            className="mt-4 cursor-pointer rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {t("Send GET Request", "发送 GET 请求")}
          </button>
        </div>

        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="m-0 text-sm font-semibold">POST /api/echo</h2>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-3 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => void callPost()}
            className="mt-3 cursor-pointer rounded-sm bg-[var(--ink)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            {t("Send POST Request", "发送 POST 请求")}
          </button>
        </div>
      </div>

      {output && (
        <pre className="overflow-x-auto rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-xs text-[var(--ink)]">
          {output}
        </pre>
      )}
    </div>
  );
}
