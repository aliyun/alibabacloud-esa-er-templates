<script setup lang="ts">
import type { MessageKey } from "~/i18n/messages";

const { t } = useLocale();

useHead({
  title: computed(() => t("overview.pageTitle")),
});

const { data: buildInfo } = await useAsyncData("overview-build", async () => ({
  builtAt: new Date().toISOString(),
}));

const routes: Array<{
  path: string;
  modeKey: MessageKey;
  badgeClass: string;
  directive: string;
  summaryKey: MessageKey;
}> = [
  {
    path: "/ssg",
    modeKey: "overview.route.ssg.mode",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    directive: "routeRules: { prerender: true }",
    summaryKey: "overview.route.ssg.summary",
  },
  {
    path: "/isr",
    modeKey: "overview.route.isr.mode",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    directive: "routeRules: { isr: 10 }",
    summaryKey: "overview.route.isr.summary",
  },
  {
    path: "/ssr",
    modeKey: "overview.route.ssr.mode",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    directive: "routeRules: { ssr: true }",
    summaryKey: "overview.route.ssr.summary",
  },
  {
    path: "/streaming",
    modeKey: "overview.route.streaming.mode",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    directive: "Nitro sendStream (NDJSON)",
    summaryKey: "overview.route.streaming.summary",
  },
  {
    path: "/image",
    modeKey: "overview.route.image.mode",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    directive: "@nuxt/image (/_ipx)",
    summaryKey: "overview.route.image.summary",
  },
  {
    path: "/api-demo",
    modeKey: "overview.route.api.mode",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
    directive: "server/api/*.ts",
    summaryKey: "overview.route.api.summary",
  },
  {
    path: "/csr",
    modeKey: "overview.route.csr.mode",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
    directive: "routeRules: { ssr: false }",
    summaryKey: "overview.route.csr.summary",
  },
];

interface ProbeResult {
  timestamp: string;
  requestId: string;
  runtime: string;
  latencyMs: number;
}

const probe = ref<ProbeResult | null>(null);
const probeLoading = ref(false);
const probeError = ref<{ message?: string } | null>(null);

async function runProbe() {
  probeLoading.value = true;
  probeError.value = null;
  const start = performance.now();
  try {
    const data = await $fetch<{
      timestamp: string;
      requestId: string;
      runtime: string;
    }>("/api/time?label=overview-probe");
    probe.value = {
      timestamp: data.timestamp,
      requestId: data.requestId,
      runtime: data.runtime,
      latencyMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    probeError.value = {
      message: err instanceof Error ? err.message : undefined,
    };
  } finally {
    probeLoading.value = false;
  }
}
</script>

<template>
  <div class="framework-home space-y-10">
    <section class="hero">
      <div class="hero-kicker">
        <span>{{ t("overview.eyebrow.brand") }}</span>
        <span aria-hidden="true">/</span>
        <span>{{ t("overview.eyebrow.tag") }}</span>
      </div>
      <h1>
        {{ t("overview.heading") }}
      </h1>
      <p>
        {{ t("overview.intro.beforeCode") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">routeRules</code>{{ t("overview.intro.afterCode") }}
      </p>
      <div class="hero-actions">
        <a href="#matrix-heading">
          {{ t("hero.routes") }} <span aria-hidden="true">↓</span>
        </a>
        <NuxtLink to="/ssr">
          {{ t("hero.ssr") }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
    </section>

    <section aria-labelledby="matrix-heading">
      <div class="mb-3 flex items-baseline justify-between">
        <h2
          id="matrix-heading"
          class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
        >
          {{ t("overview.matrix.heading") }}
        </h2>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          {{ t("overview.matrix.count", { count: routes.length }) }}
        </span>
      </div>

      <div class="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                <th class="px-4 py-3">{{ t("overview.matrix.col.route") }}</th>
                <th class="px-4 py-3">{{ t("overview.matrix.col.mode") }}</th>
                <th class="px-4 py-3">{{ t("overview.matrix.col.config") }}</th>
                <th class="px-4 py-3">{{ t("overview.matrix.col.behavior") }}</th>
                <th class="px-4 py-3 text-right">{{ t("overview.matrix.col.inspect") }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border)]">
              <tr
                v-for="item in routes"
                :key="item.path"
                class="transition-colors hover:bg-[var(--bg)]"
              >
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                  {{ item.path }}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5">
                  <span
                    class="inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium"
                    :class="item.badgeClass"
                  >
                    {{ t(item.modeKey) }}
                  </span>
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {{ item.directive }}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {{ t(item.summaryKey) }}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 text-right">
                  <NuxtLink
                    :to="item.path"
                    class="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:text-[var(--accent-hover)] hover:underline"
                  >
                    {{ t("overview.matrix.open") }}
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="build-details">
        <span>{{ t("overview.meta.indexMode") }}</span>
        <span>{{ t("overview.meta.builtUtc", { time: buildInfo?.builtAt ?? "" }) }}</span>
        <span>{{ t("overview.meta.framework") }}</span>
      </div>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="m-0 text-sm font-semibold text-[var(--ink)]">
            {{ t("overview.probe.heading") }}
          </h2>
          <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
            {{ t("overview.probe.descBefore") }}
            <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-[11px]">
              GET /api/time
            </code>{{ t("overview.probe.descAfter") }}
          </p>
        </div>
        <button
          type="button"
          :disabled="probeLoading"
          class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          @click="runProbe"
        >
          {{ probeLoading ? t("overview.probe.buttonLoading") : t("overview.probe.buttonIdle") }}
        </button>
      </div>

      <p v-if="probeError" class="mt-3 mb-0 font-mono text-xs text-red-700">
        {{
          t("overview.probe.errorPrefix", {
            message: probeError.message || t("overview.probe.errorFallback"),
          })
        }}
      </p>

      <dl
        v-if="probe"
        class="mt-4 mb-0 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-4"
      >
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("overview.probe.serverUtc") }}
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.timestamp }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("overview.probe.requestId") }}
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.requestId }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("overview.probe.runtime") }}
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs text-[var(--ink)]">
            {{ probe.runtime }}
          </dd>
        </div>
        <div>
          <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("overview.probe.roundTrip") }}
          </dt>
          <dd class="m-0 mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
            {{ probe.latencyMs }} ms
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>
