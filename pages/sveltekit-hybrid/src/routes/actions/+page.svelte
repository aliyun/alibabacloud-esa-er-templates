<script lang="ts">
  import { enhance } from '$app/forms';
  import { i18n } from '$lib/i18n/locale.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();
  let submitting = $state(false);
</script>

<svelte:head>
  <title>{i18n.t('site.titleWithPage', { page: i18n.t('actions.pageTitle') })}</title>
</svelte:head>

<div class="space-y-8">
  <header class="border-t-2 border-[var(--ink)] pt-5">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-xs border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-[11px] font-medium text-rose-800">
        {i18n.t('actions.badge')}
      </span>
      <span class="font-mono text-xs text-[var(--ink-muted)]">
        {i18n.t('actions.directive')}
      </span>
    </div>
    <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
      {i18n.t('actions.title')}
    </h1>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
      {i18n.t('actions.description')}
    </p>
    <p class="mt-4 border-l-2 border-[var(--accent)] pl-3 text-sm font-medium leading-relaxed text-[var(--ink)]">
      {i18n.t('actions.httpsNotice')}
    </p>
  </header>

  {#if form?.error}
    <div class="rounded-sm border border-red-200 bg-red-50 px-4 py-3 font-mono text-xs text-red-700">
      {form.error}
    </div>
  {:else if form?.ok && form.action === 'add'}
    <div class="rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 font-mono text-xs text-emerald-800">
      {i18n.t('actions.savedBanner', { id: form.savedId })}
    </div>
  {:else if form?.ok && form.action === 'clear'}
    <div class="rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-xs text-amber-800">
      {i18n.t('actions.clearedBanner')}
    </div>
  {/if}

  <section class="grid gap-6 lg:grid-cols-12">
    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {i18n.t('actions.formHeading')}
      </h2>
      <form
        method="POST"
        action="?/add"
        use:enhance={() => {
          submitting = true;
          return async ({ update }) => {
            await update();
            submitting = false;
          };
        }}
        class="mt-4 space-y-4"
      >
        <div>
          <label for="note-author" class="block text-xs font-medium text-[var(--ink-secondary)]">
            {i18n.t('actions.authorLabel')}
          </label>
          <input
            id="note-author"
            name="author"
            type="text"
            value="ESA Engineer"
            placeholder={i18n.t('actions.authorPlaceholder')}
            class="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <div>
          <label for="note-message" class="block text-xs font-medium text-[var(--ink-secondary)]">
            {i18n.t('actions.messageLabel')}
          </label>
          <textarea
            id="note-message"
            name="message"
            rows="3"
            required
            placeholder={i18n.t('actions.messagePlaceholder')}
            class="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={submitting}
          class="inline-flex w-full cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {submitting ? i18n.t('actions.submitting') : i18n.t('actions.submitButton')}
        </button>
      </form>
    </div>

    <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7">
      <div class="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {i18n.t('actions.listHeading', { count: data.notes.length })}
        </h2>
        {#if data.notes.length > 0}
          <form method="POST" action="?/clear" use:enhance>
            <button
              type="submit"
              class="cursor-pointer rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              {i18n.t('actions.clearButton')}
            </button>
          </form>
        {/if}
      </div>

      {#if data.notes.length === 0}
        <p class="mt-4 mb-0 text-xs leading-relaxed text-[var(--ink-muted)]">
          {i18n.t('actions.empty')}
        </p>
      {:else}
        <ul class="mt-4 mb-0 list-none space-y-3 p-0">
          {#each data.notes as note (note.id)}
            <li class="rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <span>
                  <strong class="text-[var(--ink)]">{note.author}</strong> · #{note.id}
                </span>
                <span>{note.createdAt}</span>
              </div>
              <p class="mt-1.5 mb-0 text-xs leading-relaxed text-[var(--ink)]">{note.message}</p>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  </section>
</div>
