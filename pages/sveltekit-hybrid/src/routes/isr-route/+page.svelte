<script lang="ts">
  import ElapsedClock from '$lib/components/ElapsedClock.svelte';
  import IsrHeadersInspector from '$lib/components/IsrHeadersInspector.svelte';
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const adapterSnippet = `// vite.config.ts
sveltekit({
  adapter: esa({
    isr: {
      routes: {
        "/isr-route": {
          maxAge: 10,
          swr: 60,
          tags: ["isr-route-demo"],
        },
      },
    },
  }),
})`;
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('isrRoute.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800">
          {i18n.t('isrRoute.badge')}
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          esa(&#123; isr: &#123; routes: &#123; "/isr-route": &#123; maxAge: 10, swr: 60 &#125; &#125; &#125; &#125;)
        </span>
      </div>
      <a
        href="/isr"
        class="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
      >
        {i18n.t('isrRoute.switchToCache')}
      </a>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('isrRoute.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('isrRoute.description')}
    </p>
  </header>

  <section
    class="grid gap-4 sm:grid-cols-3"
    data-isr-generated-at={data.generatedAt}
    data-isr-generation-id={data.generationId}
  >
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('isr.cachedSnapshot')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
        {data.generatedAt}
      </div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('isr.generationId')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
        {data.generationId}
      </div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('isr.sharedCacheTtl')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
        {i18n.t('isrRoute.sharedCacheTtlValue')}
      </div>
    </div>
  </section>

  <ElapsedClock
    generatedAt={data.generatedAt}
    headingKey="isr.windowTitle"
    elapsedLabelKey="isr.elapsedAge"
    stateLabelKey="isr.cacheState"
    ttlSeconds={data.ttlSeconds}
  />

  <IsrHeadersInspector />

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
      {i18n.t('isrRoute.configHeading')}
    </h2>
    <pre class="mt-3 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">{adapterSnippet}</pre>
    <p class="mt-4 mb-0 text-xs leading-relaxed text-[var(--ink-muted)]">
      {i18n.t('isrRoute.configNote')}
    </p>
  </section>
</div>
