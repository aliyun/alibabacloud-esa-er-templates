<script setup lang="ts">
const { t } = useLocale();

useHead({
  title: computed(() => t("isr.pageTitle")),
});

const { data } = await useAsyncData("isr-snapshot", async () => {
  const generatedAt = new Date().toISOString();
  const generationId = createDemoId();
  return { generatedAt, generationId };
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
          ISR · 10s TTL
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          routeRules: { &apos;/isr&apos;: { isr: 10 } }
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("isr.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("isr.desc.beforeCode") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">routeRules</code>
        {{ t("isr.desc.afterCode") }}
      </p>
    </header>

    <section
      class="grid gap-4 sm:grid-cols-3"
      :data-isr-generated-at="data?.generatedAt"
      :data-isr-generation-id="data?.generationId"
    >
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("isr.card.cachedSnapshot") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.generatedAt }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("isr.card.generationId") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.generationId }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("isr.card.revalidateInterval") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ t("isr.card.revalidateValue") }}
        </div>
      </div>
    </section>

    <ElapsedClock
      v-if="data?.generatedAt"
      :generated-at="data.generatedAt"
      :revalidate-seconds="10"
    />

    <IsrHeadersInspector />

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("isr.policy.heading") }}
      </h2>
      <ol class="mt-3 mb-0 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        <li>
          {{ t("isr.policy.step1.beforeId") }}
          <strong class="text-[var(--ink)]">{{ t("isr.policy.step1.id") }}</strong>
          {{ t("isr.policy.step1.between") }}
          <strong class="text-[var(--ink)]">{{ t("isr.policy.step1.snapshot") }}</strong>
          {{ t("isr.policy.step1.after") }}
        </li>
        <li>
          {{ t("isr.policy.step2") }}
        </li>
        <li>
          {{ t("isr.policy.step3") }}
        </li>
      </ol>
      <p class="mt-4 mb-0 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
        {{ t("isr.policy.footerBefore") }}
        <code class="font-mono">nuxt.config.ts</code>{{ t("isr.policy.footerAfter") }}
      </p>
    </section>
  </div>
</template>
