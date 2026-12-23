<script setup lang="ts">
const { t } = useLocale();

useHead({
  title: computed(() => t("ssr.pageTitle")),
});

const route = useRoute();

const headerKeys = [
  "host",
  "user-agent",
  "accept-language",
  "accept-encoding",
  "x-forwarded-for",
  "x-forwarded-proto",
] as const;

const { data } = await useAsyncData(
  () => `ssr-${JSON.stringify(route.query)}`,
  async () => {
    const reqHeaders = import.meta.server
      ? useRequestHeaders([...headerKeys])
      : {};

    return {
      renderedAt: new Date().toISOString(),
      requestId: createDemoId(),
      runtime: import.meta.server ? `Node ${process.version}` : null,
      headers: headerKeys.map((name) => ({
        name,
        value: reqHeaders[name] ?? null,
      })),
    };
  }
);

const queryEntries = computed(() =>
  Object.entries(route.query).map(([key, value]) => ({
    key,
    value: Array.isArray(value) ? value.join(", ") : String(value ?? ""),
  }))
);
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-medium text-teal-800">
          SSR
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          routeRules: { &apos;/ssr&apos;: { ssr: true } }
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("ssr.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("ssr.desc.beforeCode") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">useRequestHeaders()</code>{{ t("ssr.desc.afterCode") }}
      </p>
    </header>

    <section :data-ssr-request-id="data?.requestId" class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssr.card.renderedAt") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.renderedAt }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssr.card.requestId") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">
          {{ data?.requestId }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssr.card.renderContext") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.runtime ?? t("ssr.runtime.clientTransition") }}
        </div>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssr.query.heading") }}
        </h2>
        <div class="flex flex-wrap gap-2 font-mono text-xs">
          <a
            href="/ssr?env=preview&debug=1"
            class="rounded-xs border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink)] no-underline hover:border-[var(--ink)]"
          >
            ?env=preview&amp;debug=1
          </a>
          <a
            href="/ssr?filter=active&page=2"
            class="rounded-xs border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[var(--ink)] no-underline hover:border-[var(--ink)]"
          >
            ?filter=active&amp;page=2
          </a>
          <a
            href="/ssr"
            class="rounded-xs border border-[var(--border)] px-2.5 py-1 text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]"
          >
            {{ t("ssr.query.reset") }}
          </a>
        </div>
      </div>

      <div class="mt-4 rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs">
        <span v-if="queryEntries.length === 0" class="text-[var(--ink-muted)]">
          {{ t("ssr.query.empty") }}
        </span>
        <dl v-else class="m-0 grid gap-2 sm:grid-cols-2">
          <div v-for="entry in queryEntries" :key="entry.key" class="flex gap-2">
            <dt class="text-[var(--ink-muted)]">{{ entry.key }}:</dt>
            <dd class="m-0 font-semibold text-[var(--ink)]">{{ entry.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="border-b border-[var(--border)] px-5 py-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssr.headers.heading") }}
        </h2>
      </div>
      <div class="divide-y divide-[var(--border)]">
        <div
          v-for="header in data?.headers ?? []"
          :key="header.name"
          class="grid gap-1 px-5 py-3 sm:grid-cols-12 sm:gap-4"
        >
          <div class="font-mono text-xs font-medium text-[var(--ink-muted)] sm:col-span-3">
            {{ header.name }}
          </div>
          <div class="break-all font-mono text-xs text-[var(--ink)] sm:col-span-9">
            {{ header.value ?? t("ssr.headers.notPresent") }}
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
