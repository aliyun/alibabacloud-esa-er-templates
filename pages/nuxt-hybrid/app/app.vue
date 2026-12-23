<script setup lang="ts">
import type { MessageKey } from "~/i18n/messages";

const route = useRoute();
const { locale, setLocale, initLocale, t } = useLocale();

onMounted(() => {
  initLocale();
});

const navItems: Array<{ to: string; labelKey: MessageKey }> = [
  { to: "/", labelKey: "app.nav.overview" },
  { to: "/ssg", labelKey: "app.nav.ssg" },
  { to: "/isr", labelKey: "app.nav.isr" },
  { to: "/ssr", labelKey: "app.nav.ssr" },
  { to: "/streaming", labelKey: "app.nav.streaming" },
  { to: "/image", labelKey: "app.nav.image" },
  { to: "/api-demo", labelKey: "app.nav.api" },
  { to: "/csr", labelKey: "app.nav.csr" },
];
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div class="mx-auto max-w-5xl px-5 sm:px-8">
        <div class="flex h-11 items-center justify-between gap-4">
          <div class="flex min-w-0 items-center gap-2.5">
            <NuxtLink
              to="/"
              class="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[var(--ink)] no-underline"
            >
              <span class="framework-logo" aria-hidden="true"></span>
              <span class="whitespace-nowrap">{{ t("app.brand") }}</span>
            </NuxtLink>
            <span class="hidden whitespace-nowrap rounded-sm border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--ink-muted)] sm:inline-block">
              Nuxt 4.7
            </span>
          </div>

          <div
            role="group"
            :aria-label="t('app.lang.ariaLabel')"
            class="inline-flex shrink-0 items-center rounded-sm border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              :aria-pressed="locale === 'en'"
              class="cursor-pointer rounded-xs px-2 py-0.5 transition-colors"
              :class="
                locale === 'en'
                  ? 'bg-[var(--ink)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              "
              @click="setLocale('en')"
            >
              EN
            </button>
            <button
              type="button"
              :aria-pressed="locale === 'zh'"
              class="cursor-pointer rounded-xs px-2 py-0.5 transition-colors"
              :class="
                locale === 'zh'
                  ? 'bg-[var(--ink)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              "
              @click="setLocale('zh')"
            >
              中文
            </button>
          </div>
        </div>

        <nav :aria-label="t('app.nav.ariaLabel')" class="flex flex-wrap items-center gap-1 border-t border-[var(--border)]/60 py-1.5">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="whitespace-nowrap rounded-sm px-2 py-1 text-xs font-medium no-underline transition-colors"
            :class="
              route.path === item.to
                ? 'bg-[var(--ink)] text-white'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
            "
          >
            {{ t(item.labelKey) }}
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-12">
      <NuxtPage />
    </main>

    <footer class="border-t border-[var(--border)] bg-[var(--surface)]">
      <div class="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p class="m-0">
          {{ t("app.footer.title") }}
        </p>
        <p class="m-0 font-mono">
          {{ t("app.footer.stack") }}
        </p>
      </div>
    </footer>
  </div>
</template>
