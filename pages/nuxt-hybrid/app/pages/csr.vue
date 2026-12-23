<script setup lang="ts">
const { t } = useLocale();

useHead({
  title: computed(() => t("csr.pageTitle")),
});

interface CookieNote {
  id: string;
  text: string;
  at: string;
}

const displayNameCookie = useCookie<string>("esa_nuxt_name", {
  default: () => "Guest",
  maxAge: 60 * 60 * 24,
});

const roleCookie = useCookie<string>("esa_nuxt_role", {
  default: () => "viewer",
  maxAge: 60 * 60 * 24,
});

const notesCookie = useCookie<CookieNote[]>("esa_nuxt_notes", {
  default: () => [],
  maxAge: 60 * 60 * 24,
});

const draftNote = ref("");
const mountedAt = ref(new Date().toISOString());
const viewport = ref("--");
const timeZone = ref("--");
const language = ref("--");

function updateClientTelemetry() {
  viewport.value = `${window.innerWidth} × ${window.innerHeight}`;
  timeZone.value = Intl.DateTimeFormat().resolvedOptions().timeZone;
  language.value = navigator.language;
}

onMounted(() => {
  updateClientTelemetry();
  window.addEventListener("resize", updateClientTelemetry);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateClientTelemetry);
});

function addNote() {
  const text = draftNote.value.trim().slice(0, 140);
  if (!text) return;
  const entry: CookieNote = {
    id: createDemoId(),
    text,
    at: new Date().toISOString(),
  };
  notesCookie.value = [entry, ...(notesCookie.value ?? [])].slice(0, 8);
  draftNote.value = "";
}

function clearNotes() {
  notesCookie.value = [];
}
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-800">
          {{ t("csr.badge") }}
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          routeRules: { &apos;/csr&apos;: { ssr: false } } · useCookie()
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("csr.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("csr.desc.part1") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">ssr: false</code>{{ t("csr.desc.part2") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">useCookie</code>
        {{ t("csr.desc.part3") }}
      </p>
    </header>

    <section class="grid gap-4 sm:grid-cols-2">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.telemetry.clientMount") }}
        </div>
        <div class="mt-1.5 font-mono text-xs font-semibold text-[var(--ink)]">
          {{ mountedAt }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.telemetry.viewport") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--accent)]">
          {{ viewport }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.telemetry.timezone") }}
        </div>
        <div class="mt-1.5 font-mono text-xs font-semibold text-[var(--ink)]">
          {{ timeZone }}
        </div>
      </div>
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.telemetry.locale") }}
        </div>
        <div class="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
          {{ language }}
        </div>
      </div>
    </section>

    <div class="grid gap-5 lg:grid-cols-2">
      <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.prefs.heading") }}
        </h2>

        <label class="block">
          <span class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("csr.prefs.displayName") }}
          </span>
          <input
            v-model="displayNameCookie"
            type="text"
            maxlength="40"
            class="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>

        <label class="block">
          <span class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("csr.prefs.role") }}
          </span>
          <select
            v-model="roleCookie"
            class="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          >
            <option value="viewer">{{ t("csr.prefs.role.viewer") }}</option>
            <option value="editor">{{ t("csr.prefs.role.editor") }}</option>
            <option value="reviewer">{{ t("csr.prefs.role.reviewer") }}</option>
            <option value="admin">{{ t("csr.prefs.role.admin") }}</option>
          </select>
        </label>
      </div>

      <form
        class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4"
        @submit.prevent="addNote"
      >
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.notes.heading") }}
        </h2>

        <label class="block">
          <span class="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("csr.notes.inputLabel") }}
          </span>
          <input
            v-model="draftNote"
            type="text"
            maxlength="140"
            :placeholder="t('csr.notes.placeholder')"
            class="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>

        <div class="flex items-center gap-3">
          <button
            type="submit"
            class="inline-flex cursor-pointer items-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            {{ t("csr.notes.saveButton") }}
          </button>
          <button
            type="button"
            :disabled="(notesCookie?.length ?? 0) === 0"
            class="inline-flex cursor-pointer items-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)] disabled:opacity-50"
            @click="clearNotes"
          >
            {{ t("csr.notes.clearButton") }}
          </button>
        </div>
      </form>
    </div>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div class="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {{ t("csr.persisted.heading", { count: notesCookie?.length ?? 0 }) }}
        </h2>
        <span class="font-mono text-[11px] text-[var(--ink-muted)]">
          cookie · esa_nuxt_notes
        </span>
      </div>

      <div
        v-if="!notesCookie || notesCookie.length === 0"
        class="px-5 py-7 text-center font-mono text-xs text-[var(--ink-muted)]"
      >
        {{ t("csr.persisted.empty") }}
      </div>
      <ul v-else class="m-0 list-none divide-y divide-[var(--border)] p-0">
        <li
          v-for="entry in notesCookie"
          :key="entry.id"
          class="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <span class="text-xs text-[var(--ink)]">{{ entry.text }}</span>
          <span class="font-mono text-[11px] text-[var(--ink-muted)]">
            #{{ entry.id }} · {{ entry.at }}
          </span>
        </li>
      </ul>
    </section>
  </div>
</template>
