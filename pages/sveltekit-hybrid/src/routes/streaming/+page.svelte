<script lang="ts">
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const stages = $derived([
    { num: '01', idx: 1, expectedMs: 300, promise: data.stage1 },
    { num: '02', idx: 2, expectedMs: 900, promise: data.stage2 },
    { num: '03', idx: 3, expectedMs: 1600, promise: data.stage3 },
  ]);
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('streaming.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800">
        {i18n.t('streaming.badge')}
      </span>
      <span class="font-mono text-xs text-[var(--ink-muted)]">
        {i18n.t('streaming.directive')}
      </span>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('streaming.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('streaming.descriptionPrefix')}
      <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 font-mono text-xs">
        {data.shellIso}
      </code>
      {i18n.t('streaming.descriptionSuffix')}
    </p>
  </header>

  <div class="space-y-4">
    {#each stages as item (item.num)}
      {#await item.promise}
        <div class="rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-5">
          <div class="flex items-center justify-between gap-2 pb-3">
            <div class="flex items-center gap-2.5">
              <span class="font-mono text-xs text-[var(--ink-muted)]">{item.num}</span>
              <span class="text-sm font-medium text-[var(--ink-secondary)]">
                {i18n.t('streaming.stageTitle', { index: item.idx })}
              </span>
            </div>
            <span class="font-mono text-xs text-[var(--ink-muted)]">
              {i18n.t('streaming.stageLoading', { ms: item.expectedMs })}
            </span>
          </div>
          <div class="mt-2 grid gap-3 sm:grid-cols-3">
            <div class="skeleton-bar h-8 rounded-xs"></div>
            <div class="skeleton-bar h-8 rounded-xs"></div>
            <div class="skeleton-bar h-8 rounded-xs"></div>
          </div>
        </div>
      {:then resolved}
        <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <div class="flex items-center gap-2.5">
              <span class="font-mono text-xs font-semibold text-emerald-700">
                {resolved.stageNumber}
              </span>
              <h2 class="m-0 text-sm font-semibold text-[var(--ink)]">
                {i18n.t('streaming.stageTitle', { index: resolved.stageIndex })}
              </h2>
            </div>
            <div class="flex items-center gap-3 font-mono text-xs">
              <span class="text-[var(--ink-muted)]">{resolved.completedAt}</span>
              <span class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
                +{resolved.elapsedMs} ms
              </span>
            </div>
          </div>

          <dl class="mt-4 mb-0 grid gap-3 sm:grid-cols-3">
            <div>
              <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {i18n.t('streaming.rowBoundary')}
              </dt>
              <dd class="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
                {resolved.boundary}
              </dd>
            </div>
            <div>
              <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {i18n.t('streaming.rowDelay')}
              </dt>
              <dd class="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
                {resolved.delayMs} ms
              </dd>
            </div>
            <div>
              <dt class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {i18n.t('streaming.rowRuntime')}
              </dt>
              <dd class="mt-1 ml-0 font-mono text-xs font-medium text-[var(--ink)]">
                {resolved.runtime}
              </dd>
            </div>
          </dl>
        </div>
      {/await}
    {/each}
  </div>
</div>
