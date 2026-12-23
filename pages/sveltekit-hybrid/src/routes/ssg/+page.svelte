<script lang="ts">
  import ElapsedClock from '$lib/components/ElapsedClock.svelte';
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('ssg.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-xs border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700">
        {i18n.t('ssg.badge')}
      </span>
      <span class="font-mono text-xs text-[var(--ink-muted)]">export const prerender = true</span>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('ssg.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('ssg.description')}
    </p>
  </header>

  <section data-ssg-build-id={data.buildId} class="grid gap-4 sm:grid-cols-3">
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssg.builtAt')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.builtAt}</div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssg.buildId')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.buildId}</div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssg.cachePolicy')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
        {i18n.t('ssg.cachePolicyValue')}
      </div>
    </div>
  </section>

  <ElapsedClock
    generatedAt={data.builtAt}
    headingKey="ssg.clockHeading"
    elapsedLabelKey="ssg.elapsedAge"
    stateLabelKey="ssg.stateLabel"
    staticStateKey="ssg.stateValue"
  />

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
      {i18n.t('ssg.verifyHeading')}
    </h2>
    <p class="mt-2 mb-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('ssg.verifyBody')}
    </p>
  </section>
</div>
