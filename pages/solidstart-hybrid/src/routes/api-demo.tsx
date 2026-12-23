import { createSignal, Show } from 'solid-js';
import { useLocale } from '../locale';

export default function ApiDemoPage() {
  const { t } = useLocale();
  const [message, setMessage] = createSignal('Hello from SolidStart on ESA Pages');
  const [output, setOutput] = createSignal<string | null>(null);
  const [busy, setBusy] = createSignal(false);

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
        body: JSON.stringify({ message: message() }),
      });
      setOutput(JSON.stringify({ status: res.status, body: await res.json() }, null, 2));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div class="space-y-8">
      <header class="border-t-2 border-[var(--ink)] pt-5">
        <span class="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
          API · SolidStart Routes
        </span>
        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('Server API Endpoints', '服务端 API 路由')}
        </h1>
      </header>

      <div class="grid gap-4 md:grid-cols-2">
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 class="m-0 text-sm font-semibold">GET /api/time</h2>
          <p class="mt-1 text-xs text-[var(--ink-secondary)]">
            {t('Returns live server UTC time and Node version.', '返回实时服务端 UTC 时间与 Node 版本。')}
          </p>
          <button
            type="button"
            disabled={busy()}
            onClick={() => void callGet()}
            class="mt-4 cursor-pointer rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {t('Send GET Request', '发送 GET 请求')}
          </button>
        </div>
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 class="m-0 text-sm font-semibold">POST /api/echo</h2>
          <input
            type="text"
            value={message()}
            onInput={(e) => setMessage(e.currentTarget.value)}
            class="mt-3 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs"
          />
          <button
            type="button"
            disabled={busy()}
            onClick={() => void callPost()}
            class="mt-3 cursor-pointer rounded-sm bg-[var(--ink)] px-3 py-1.5 font-mono text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            {t('Send POST Request', '发送 POST 请求')}
          </button>
        </div>
      </div>

      <Show when={output()}>
        <pre class="overflow-x-auto rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-xs text-[var(--ink)]">
          {output()}
        </pre>
      </Show>
    </div>
  );
}
