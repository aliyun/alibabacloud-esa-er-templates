import { messages, type Locale, type MessageKey } from "~/i18n/messages";

const STORAGE_KEY = "esa-locale";

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "zh";
}

function applyDocumentLang(locale: Locale) {
  if (import.meta.client) {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }
}

export function useLocale() {
  const locale = useState<Locale>("esa-locale", () => "en");

  function setLocale(next: Locale) {
    locale.value = next;
    applyDocumentLang(next);
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions in private browsing modes.
      }
    }
  }

  function initLocale() {
    if (!import.meta.client) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        locale.value = saved;
      }
    } catch {
      // Ignore storage read errors.
    }
    applyDocumentLang(locale.value);
  }

  function t(
    key: MessageKey,
    vars?: Record<string, string | number>
  ): string {
    const dict = messages[locale.value] ?? messages.en;
    let template = dict[key] ?? messages.en[key] ?? key;
    if (vars) {
      for (const [param, value] of Object.entries(vars)) {
        template = template.replaceAll(`{${param}}`, String(value));
      }
    }
    return template;
  }

  return {
    locale,
    setLocale,
    initLocale,
    t,
  };
}
