<script setup lang="ts">
import type { MessageKey } from "~/i18n/messages";

const { t } = useLocale();

useHead({
  title: computed(() => t("ssg.pageTitle")),
});

const { data } = await useAsyncData("ssg-snapshot", async () => {
  const generatedAt = new Date().toISOString();
  return {
    generatedAt,
    buildToken: `ssg-${generatedAt.slice(11, 19).replaceAll(":", "")}`,
  };
});

const profiles: Array<{
  layerKey: MessageKey;
  rule?: string;
  ruleKey?: MessageKey;
  noteKey: MessageKey;
}> = [
  {
    layerKey: "ssg.details.doc.layer",
    rule: "'/ssg': { prerender: true }",
    noteKey: "ssg.details.doc.note",
  },
  {
    layerKey: "ssg.details.nav.layer",
    ruleKey: "ssg.details.nav.rule",
    noteKey: "ssg.details.nav.note",
  },
  {
    layerKey: "ssg.details.asset.layer",
    rule: "/_nuxt/* immutable",
    noteKey: "ssg.details.asset.note",
  },
];
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
          SSG
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          routeRules: { &apos;/ssg&apos;: { prerender: true } }
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("ssg.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("ssg.desc") }}
      </p>
    </header>

    <section :data-ssg-build-id="data?.buildToken" class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssg.card.generatedAt") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.generatedAt }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssg.card.buildToken") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ data?.buildToken }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssg.card.serverExecution") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ t("ssg.card.serverExecutionValue") }}
        </div>
      </div>
    </section>

    <ElapsedClock v-if="data?.generatedAt" :generated-at="data.generatedAt" />

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="border-b border-[var(--border)] px-5 py-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("ssg.details.heading") }}
        </h2>
      </div>
      <div class="divide-y divide-[var(--border)]">
        <div
          v-for="item in profiles"
          :key="item.layerKey"
          class="grid gap-2 px-5 py-3.5 sm:grid-cols-12 sm:items-center"
        >
          <div class="text-xs font-semibold text-[var(--ink)] sm:col-span-3">
            {{ t(item.layerKey) }}
          </div>
          <div class="font-mono text-xs text-[var(--accent)] sm:col-span-4">
            {{ item.ruleKey ? t(item.ruleKey) : item.rule }}
          </div>
          <div class="text-xs text-[var(--ink-secondary)] sm:col-span-5">
            {{ t(item.noteKey) }}
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
