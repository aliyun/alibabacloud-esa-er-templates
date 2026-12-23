<script lang="ts">
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { MessageKey } from '$lib/i18n/messages';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const routes: Array<{
    path: string;
    modeKey: MessageKey;
    badgeClass: string;
    directive: string;
    summaryKey: MessageKey;
  }> = [
    {
      path: '/ssg',
      modeKey: 'overview.route.ssg.mode',
      badgeClass: 'bg-stone-100 text-stone-700 border-stone-200',
      directive: 'export const prerender = true',
      summaryKey: 'overview.route.ssg.summary',
    },
    {
      path: '/isr',
      modeKey: 'overview.route.isr.mode',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      directive: 'export const config = { isr: { expiration: 10, swr: 60 } }',
      summaryKey: 'overview.route.isr.summary',
    },
    {
      path: '/isr-route',
      modeKey: 'overview.route.isrRoute.mode',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      directive: 'esa({ isr: { routes: { "/isr-route": { maxAge: 10, swr: 60 } } } })',
      summaryKey: 'overview.route.isrRoute.summary',
    },
    {
      path: '/ssr',
      modeKey: 'overview.route.ssr.mode',
      badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
      directive: '+page.server.ts (dynamic)',
      summaryKey: 'overview.route.ssr.summary',
    },
    {
      path: '/streaming',
      modeKey: 'overview.route.streaming.mode',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      directive: 'Unawaited Promises + {#await}',
      summaryKey: 'overview.route.streaming.summary',
    },
    {
      path: '/api-demo',
      modeKey: 'overview.route.api.mode',
      badgeClass: 'bg-zinc-100 text-zinc-800 border-zinc-200',
      directive: 'src/routes/api/*/+server.ts',
      summaryKey: 'overview.route.api.summary',
    },
    {
      path: '/actions',
      modeKey: 'overview.route.actions.mode',
      badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
      directive: 'actions + use:enhance + cookies',
      summaryKey: 'overview.route.actions.summary',
    },
  ];

  let probing = $state(false);
  let probeOutput = $state<string | null>(null);
  let probeLatency = $state<number | null>(null);

  async function runQuickProbe() {
    probing = true;
    const start = performance.now();
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const json = await res.json();
      probeLatency = Math.round(performance.now() - start);
      probeOutput = JSON.stringify(
        {
          status: res.status,
          header: res.headers.get('x-esa-template'),
          body: json,
        },
        null,
        2
      );
    } catch (err) {
      probeOutput = err instanceof Error ? err.message : 'Request failed';
    } finally {
      probing = false;
    }
  }
</script>

<div class="framework-home space-y-10">
  <section class="hero">
    <div class="hero-kicker">
      <span>{i18n.t('overview.eyebrowLeft')}</span>
      <span aria-hidden="true">/</span>
      <span>{i18n.t('overview.eyebrowRight')}</span>
    </div>
    <h1>
      {i18n.t('overview.title')}
    </h1>
    <p>
      {i18n.t('overview.description')}
    </p>
    <div class="hero-actions">
      <a href="#matrix-heading">
        {i18n.t('hero.routes')} <span aria-hidden="true">↓</span>
      </a>
      <a href="/ssr">
        {i18n.t('hero.ssr')} <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>

  <section aria-labelledby="matrix-heading">
    <div class="mb-3 flex items-baseline justify-between">
      <h2 id="matrix-heading" class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('overview.matrixHeading')}
      </h2>
      <span class="font-mono text-xs text-[var(--ink-muted)]">
        {i18n.t('overview.routesCount', { count: routes.length })}
      </span>
    </div>

    <div class="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              <th class="px-4 py-3">{i18n.t('overview.colRoute')}</th>
              <th class="px-4 py-3">{i18n.t('overview.colMode')}</th>
              <th class="px-4 py-3">{i18n.t('overview.colConfig')}</th>
              <th class="px-4 py-3">{i18n.t('overview.colBehavior')}</th>
              <th class="px-4 py-3 text-right">{i18n.t('overview.colInspect')}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border)]">
            {#each routes as route (route.path)}
              <tr class="transition-colors hover:bg-[var(--bg)]">
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[var(--ink)]">
                  {route.path}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5">
                  <span class={`inline-block rounded-xs border px-2 py-0.5 font-mono text-[11px] font-medium ${route.badgeClass}`}>
                    {i18n.t(route.modeKey)}
                  </span>
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-[var(--ink-secondary)]">
                  {route.directive}
                </td>
                <td class="px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {i18n.t(route.summaryKey)}
                </td>
                <td class="whitespace-nowrap px-4 py-3.5 text-right">
                  <a
                    href={route.path}
                    class="font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                  >
                    {i18n.t('common.open')}
                  </a>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <div class="build-details">
      <span>{i18n.t('overview.metaIndexMode')}</span>
      <span>{i18n.t('overview.metaBuilt')} {data.builtAt}</span>
      <span>{i18n.t('overview.metaFramework')}</span>
    </div>
  </section>

  <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {i18n.t('overview.probeHeading')}
        </h2>
        <p class="mt-1 mb-0 text-xs text-[var(--ink-secondary)]">
          {i18n.t('overview.probeSubtitle')}
        </p>
      </div>
      <div class="flex items-center gap-3">
        {#if probeLatency !== null}
          <span class="font-mono text-xs text-[var(--ink-muted)]">{probeLatency} ms</span>
        {/if}
        <button
          type="button"
          disabled={probing}
          onclick={() => void runQuickProbe()}
          class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {probing ? i18n.t('overview.probeRunning') : i18n.t('overview.probeButton')}
        </button>
      </div>
    </div>
    {#if probeOutput}
      <pre class="mt-4 mb-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs text-[var(--ink)]">{probeOutput}</pre>
    {/if}
  </section>
</div>
