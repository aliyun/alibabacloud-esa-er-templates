<script lang="ts">
  import { i18n } from '$lib/i18n/locale.svelte';

  let getLoading = $state(false);
  let getResult = $state<{ status: number; header: string | null; body: string } | null>(null);

  let postMessage = $state('Hello from ESA SvelteKit API');
  let postLoading = $state(false);
  let postResult = $state<{ status: number; header: string | null; body: string } | null>(null);

  async function callTime() {
    getLoading = true;
    try {
      const res = await fetch('/api/time', { cache: 'no-store' });
      const data = await res.json();
      getResult = {
        status: res.status,
        header: res.headers.get('x-esa-template'),
        body: JSON.stringify(data, null, 2),
      };
    } catch (err) {
      getResult = {
        status: 0,
        header: null,
        body: err instanceof Error ? err.message : 'Request failed',
      };
    } finally {
      getLoading = false;
    }
  }

  async function callEcho(e: SubmitEvent) {
    e.preventDefault();
    postLoading = true;
    try {
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: postMessage }),
      });
      const data = await res.json();
      postResult = {
        status: res.status,
        header: res.headers.get('x-esa-template'),
        body: JSON.stringify(data, null, 2),
      };
    } catch (err) {
      postResult = {
        status: 0,
        header: null,
        body: err instanceof Error ? err.message : 'Request failed',
      };
    } finally {
      postLoading = false;
    }
  }
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('api.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-xs border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800">
        {i18n.t('api.badge')}
      </span>
      <span class="font-mono text-xs text-[var(--ink-muted)]">
        GET /api/time · POST /api/echo
      </span>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('api.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('api.description')}
    </p>
  </header>

  <section class="grid gap-6 lg:grid-cols-2">
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 font-mono text-sm font-semibold text-[var(--ink)]">
        {i18n.t('api.getHeading')}
      </h2>
      <p class="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {i18n.t('api.getDesc')}
      </p>
      <button
        type="button"
        disabled={getLoading}
        onclick={() => void callTime()}
        class="mt-3 inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {getLoading ? i18n.t('common.loading') : i18n.t('api.getButton')}
      </button>

      {#if getResult}
        <div class="mt-4 space-y-2">
          <div class="flex flex-wrap gap-4 font-mono text-xs text-[var(--ink-muted)]">
            <span>{i18n.t('api.responseStatus')}: <strong class="text-[var(--ink)]">{getResult.status}</strong></span>
            <span>{i18n.t('api.responseHeader')}: <strong class="text-[var(--accent)]">{getResult.header ?? '(none)'}</strong></span>
          </div>
          <pre class="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)]">{getResult.body}</pre>
        </div>
      {/if}
    </div>

    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 font-mono text-sm font-semibold text-[var(--ink)]">
        {i18n.t('api.postHeading')}
      </h2>
      <p class="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
        {i18n.t('api.postDesc')}
      </p>
      <form onsubmit={callEcho} class="mt-3 space-y-3">
        <div>
          <label for="echo-msg" class="block text-xs font-medium text-[var(--ink-secondary)]">
            {i18n.t('api.postLabel')}
          </label>
          <input
            id="echo-msg"
            type="text"
            bind:value={postMessage}
            placeholder={i18n.t('api.postPlaceholder')}
            class="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={postLoading}
          class="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {postLoading ? i18n.t('common.loading') : i18n.t('api.postButton')}
        </button>
      </form>

      {#if postResult}
        <div class="mt-4 space-y-2">
          <div class="flex flex-wrap gap-4 font-mono text-xs text-[var(--ink-muted)]">
            <span>{i18n.t('api.responseStatus')}: <strong class="text-[var(--ink)]">{postResult.status}</strong></span>
            <span>{i18n.t('api.responseHeader')}: <strong class="text-[var(--accent)]">{postResult.header ?? '(none)'}</strong></span>
          </div>
          <pre class="m-0 overflow-x-auto rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)]">{postResult.body}</pre>
        </div>
      {/if}
    </div>
  </section>
</div>
