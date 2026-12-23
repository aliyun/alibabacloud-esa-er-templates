<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { MessageKey } from '$lib/i18n/messages';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();

  const navItems: Array<{ href: string; labelKey: MessageKey }> = [
    { href: '/', labelKey: 'nav.overview' },
    { href: '/ssg', labelKey: 'nav.ssg' },
    { href: '/isr', labelKey: 'nav.isr' },
    { href: '/isr-route', labelKey: 'nav.isrRoute' },
    { href: '/ssr', labelKey: 'nav.ssr' },
    { href: '/streaming', labelKey: 'nav.streaming' },
    { href: '/api-demo', labelKey: 'nav.api' },
    { href: '/actions', labelKey: 'nav.actions' },
  ];

  $effect(() => {
    i18n.init();
  });

  const currentPath = $derived(page.url.pathname.replace(/\/$/, '') || '/');
</script>

<svelte:head>
  <title>{i18n.t('site.title')}</title>
  <meta
    name="description"
    content="Hybrid rendering reference template built with SvelteKit 3 and @alicloud-esa/sveltekit for Alibaba Cloud ESA Pages."
  />
</svelte:head>

<header class="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
  <div class="mx-auto max-w-5xl px-5 sm:px-8">
    <div class="flex h-11 items-center justify-between gap-4">
      <div class="flex min-w-0 items-center gap-2.5">
        <a
          href="/"
          class="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
        >
          <span class="framework-logo" aria-hidden="true"></span>
          <span class="whitespace-nowrap">{i18n.t('brand.name')}</span>
        </a>
        <span class="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--ink-muted)] sm:inline-block">
          SvelteKit 3.5
        </span>
      </div>

      <div
        role="group"
        aria-label={i18n.t('a11y.languageSwitcher')}
        class="inline-flex shrink-0 items-center rounded-sm border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
      >
        <button
          type="button"
          aria-pressed={i18n.current === 'en'}
          onclick={() => i18n.set('en')}
          class={`cursor-pointer rounded-xs px-2 py-0.5 font-medium transition-colors ${
            i18n.current === 'en'
              ? 'bg-[var(--ink)] text-white'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          aria-pressed={i18n.current === 'zh'}
          onclick={() => i18n.set('zh')}
          class={`cursor-pointer rounded-xs px-2 py-0.5 font-medium transition-colors ${
            i18n.current === 'zh'
              ? 'bg-[var(--ink)] text-white'
              : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
          }`}
        >
          中文
        </button>
      </div>
    </div>

    <nav aria-label={i18n.t('a11y.primaryNav')} class="flex flex-wrap items-center gap-1 border-t border-[var(--border)]/60 py-1.5">
      {#each navItems as item (item.href)}
        {@const active = currentPath === item.href}
        <a
          href={item.href}
          class={`whitespace-nowrap rounded-sm px-2 py-1 text-xs font-medium no-underline transition-colors ${
            active
              ? 'bg-[var(--ink)] text-white'
              : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
          }`}
        >
          {i18n.t(item.labelKey)}
        </a>
      {/each}
    </nav>
  </div>
</header>

<main class="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
  {@render children()}
</main>

<footer class="border-t border-[var(--border)] bg-[var(--surface)]">
  <div class="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
    <p class="m-0">{i18n.t('footer.left')}</p>
    <p class="m-0 font-mono">{i18n.t('footer.right')}</p>
  </div>
</footer>
