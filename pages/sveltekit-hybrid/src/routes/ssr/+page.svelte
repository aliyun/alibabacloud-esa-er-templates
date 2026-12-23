<script lang="ts">
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('ssr.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-xs border border-orange-200 bg-orange-50 px-2 py-0.5 font-mono text-[11px] font-medium text-orange-800">
        {i18n.t('ssr.badge')}
      </span>
      <span class="font-mono text-xs text-[var(--ink-muted)]">+page.server.ts · dynamic</span>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('ssr.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('ssr.description')}
    </p>
  </header>

  <section data-ssr-request-id={data.requestId} class="grid gap-4 sm:grid-cols-3">
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssr.renderedAt')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.renderedAt}</div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssr.requestId')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">{data.requestId}</div>
    </div>
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
      <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssr.clientIp')}
      </div>
      <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
        {data.clientAddress}
      </div>
    </div>
  </section>

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
      {i18n.t('ssr.queryHeading')}
    </h2>
    <form method="GET" action="/ssr" class="mt-3 flex flex-wrap items-end gap-3">
      <div class="min-w-56 flex-1">
        <label for="ssr-name" class="block text-xs font-medium text-[var(--ink-secondary)]">
          {i18n.t('ssr.queryLabel')}
        </label>
        <input
          id="ssr-name"
          name="name"
          type="text"
          value={data.name}
          placeholder={i18n.t('ssr.queryPlaceholder')}
          class="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        {i18n.t('ssr.queryApply')}
      </button>
    </form>
    {#if data.name}
      <p class="mt-3 mb-0 rounded-xs border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
        {i18n.t('ssr.queryGreeting', { name: data.name })}
      </p>
    {/if}
  </section>

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
    <div class="border-b border-[var(--border)] px-5 py-3">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssr.platformHeading')}
      </h2>
    </div>
    <div class="divide-y divide-[var(--border)] font-mono text-xs">
      <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
        <div class="text-[var(--ink-muted)] sm:col-span-3">runtime</div>
        <div class="text-[var(--ink)] sm:col-span-9">Node {data.nodeVersion}</div>
      </div>
      <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
        <div class="text-[var(--ink-muted)] sm:col-span-3">request.url</div>
        <div class="break-all text-[var(--ink)] sm:col-span-9">{data.url}</div>
      </div>
      <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
        <div class="text-[var(--ink-muted)] sm:col-span-3">platform.esa.hostname</div>
        <div class="text-[var(--ink)] sm:col-span-9">{data.esaContext.hostname}</div>
      </div>
      <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
        <div class="text-[var(--ink-muted)] sm:col-span-3">platform.esa.protocol</div>
        <div class="text-[var(--ink)] sm:col-span-9">{data.esaContext.protocol}</div>
      </div>
    </div>
  </section>

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
    <div class="border-b border-[var(--border)] px-5 py-3">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('ssr.headersHeading')}
      </h2>
    </div>
    <div class="divide-y divide-[var(--border)] font-mono text-xs">
      {#each data.headers as h (h.name)}
        <div class="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
          <div class="text-[var(--ink-muted)] sm:col-span-3">{h.name}</div>
          <div class="break-all text-[var(--ink)] sm:col-span-9">{h.value}</div>
        </div>
      {/each}
    </div>
  </section>
</div>
