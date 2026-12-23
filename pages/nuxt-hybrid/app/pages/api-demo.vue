<script setup lang="ts">
const { t } = useLocale();

useHead({
  title: computed(() => t("api.pageTitle")),
});

interface ResponseRecord {
  id: number;
  method: "GET" | "POST";
  url: string;
  status: number;
  latencyMs: number;
  headers: Record<string, string>;
  body: string;
  isNetworkError?: boolean;
  at: string;
}

const label = ref("edge-probe");
const echoPayload = ref(
  JSON.stringify(
    {
      message: "hello from client",
      count: 1,
      modes: ["ssg", "isr", "ssr", "streaming", "csr"],
    },
    null,
    2
  )
);

const busy = ref<"GET" | "POST" | null>(null);
const active = ref<ResponseRecord | null>(null);
const history = ref<ResponseRecord[]>([]);
let nextRecordId = 1;

async function executeRequest(method: "GET" | "POST") {
  const id = nextRecordId++;
  busy.value = method;
  const start = performance.now();
  const url =
    method === "GET"
      ? `/api/time?label=${encodeURIComponent(label.value.trim() || "default")}`
      : "/api/echo";

  try {
    const res = await fetch(url, {
      method,
      cache: "no-store",
      headers:
        method === "POST" ? { "Content-Type": "application/json" } : undefined,
      body: method === "POST" ? echoPayload.value : undefined,
    });

    const latencyMs = Math.round(performance.now() - start);
    const rawText = await res.text();
    let formatted = rawText;
    try {
      formatted = JSON.stringify(JSON.parse(rawText), null, 2);
    } catch {
      // Keep non-JSON text.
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
        "x-esa-template": res.headers.get("x-esa-template") ?? "-",
      },
      body: formatted,
      at: new Date().toISOString().slice(11, 19),
    };

    active.value = record;
    history.value = [record, ...history.value].slice(0, 6);
  } catch (err) {
    const record: ResponseRecord = {
      id,
      method,
      url,
      status: 0,
      latencyMs: Math.round(performance.now() - start),
      headers: {},
      body: err instanceof Error ? err.message : "",
      isNetworkError: !(err instanceof Error && err.message),
      at: new Date().toISOString().slice(11, 19),
    };
    active.value = record;
  } finally {
    busy.value = null;
  }
}
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
          {{ t("api.badge") }}
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          server/api/time.get.ts · server/api/echo.post.ts
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("api.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("api.desc.beforeCode") }}
        <code class="font-mono text-xs">routeRules</code>
        {{ t("api.desc.afterCode") }}
      </p>
    </header>

    <div class="grid gap-5 lg:grid-cols-2">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-xs font-semibold text-[var(--accent)]">
            GET /api/time
          </span>
          <span class="font-mono text-[11px] text-[var(--ink-muted)]">
            {{ t("api.get.subtitle") }}
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("api.get.desc") }}
        </p>

        <label class="mt-4 block">
          <span class="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("api.get.inputLabel") }}
          </span>
          <input
            v-model="label"
            type="text"
            class="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>

        <button
          type="button"
          :disabled="busy !== null"
          class="mt-4 inline-flex cursor-pointer items-center rounded-sm bg-[var(--ink)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
          @click="executeRequest('GET')"
        >
          {{ busy === "GET" ? t("api.buttonSending") : t("api.get.buttonIdle") }}
        </button>
      </div>

      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-xs font-semibold text-emerald-700">
            POST /api/echo
          </span>
          <span class="font-mono text-[11px] text-[var(--ink-muted)]">
            {{ t("api.post.subtitle") }}
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("api.post.desc") }}
        </p>

        <label class="mt-4 block">
          <span class="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("api.post.inputLabel") }}
          </span>
          <textarea
            v-model="echoPayload"
            rows="5"
            class="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>

        <button
          type="button"
          :disabled="busy !== null"
          class="mt-3 inline-flex cursor-pointer items-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          @click="executeRequest('POST')"
        >
          {{ busy === "POST" ? t("api.buttonSending") : t("api.post.buttonIdle") }}
        </button>
      </div>
    </div>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("api.inspector.heading") }}
        </h2>
        <div v-if="active" class="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span
            class="rounded-xs px-2 py-0.5 font-semibold"
            :class="
              active.status >= 200 && active.status < 300
                ? 'bg-emerald-50 text-emerald-800'
                : 'bg-red-50 text-red-700'
            "
          >
            HTTP {{ active.status || "ERR" }}
          </span>
          <span class="text-[var(--ink-secondary)]">
            {{ active.method }} {{ active.url }}
          </span>
          <span class="text-[var(--ink-muted)]">{{ active.latencyMs }} ms</span>
        </div>
      </div>

      <div v-if="active" class="space-y-4 p-5">
        <dl class="m-0 grid gap-3 border-b border-[var(--border)] pb-4 sm:grid-cols-4">
          <div v-for="(val, key) in active.headers" :key="key">
            <dt class="font-mono text-[11px] text-[var(--ink-muted)]">{{ key }}</dt>
            <dd class="m-0 mt-0.5 break-all font-mono text-xs text-[var(--ink)]">
              {{ val }}
            </dd>
          </div>
        </dl>
        <pre class="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">{{ active.isNetworkError ? t("api.inspector.networkError") : active.body }}</pre>
      </div>
      <div v-else class="px-5 py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
        {{ t("api.inspector.empty") }}
      </div>
    </section>

    <section
      v-if="history.length > 0"
      class="rounded-sm border border-[var(--border)] bg-[var(--surface)]"
    >
      <div class="border-b border-[var(--border)] px-5 py-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("api.history.heading") }}
        </h2>
      </div>
      <div class="divide-y divide-[var(--border)]">
        <button
          v-for="item in history"
          :key="item.id"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between px-5 py-2.5 text-left font-mono text-xs transition-colors hover:bg-[var(--bg)]"
          @click="active = item"
        >
          <span class="flex items-center gap-3">
            <span class="text-[var(--ink-muted)]">{{ item.at }}</span>
            <span class="font-semibold text-[var(--ink)]">{{ item.method }}</span>
            <span class="text-[var(--ink-secondary)]">{{ item.url }}</span>
          </span>
          <span class="flex items-center gap-3">
            <span>{{ item.status }}</span>
            <span class="text-[var(--ink-muted)]">{{ item.latencyMs }} ms</span>
          </span>
        </button>
      </div>
    </section>
  </div>
</template>
