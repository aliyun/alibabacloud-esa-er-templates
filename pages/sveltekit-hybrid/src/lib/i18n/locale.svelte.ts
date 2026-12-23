import { browser } from '$app/env';
import { messages, type Locale, type MessageKey } from './messages';

const STORAGE_KEY = 'esa-locale';

class LocaleStore {
  current = $state<Locale>('en');

  init() {
    if (!browser) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') {
        this.current = saved;
      }
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = this.current === 'zh' ? 'zh-CN' : 'en';
  }

  set(next: Locale) {
    this.current = next;
    if (!browser) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  }

  t(key: MessageKey, vars?: Record<string, string | number>): string {
    const dict = messages[this.current] ?? messages.en;
    const raw = dict[key] ?? messages.en[key] ?? key;
    if (!vars) return raw;
    return raw.replace(/\{(\w+)\}/g, (_, name: string) =>
      Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : `{${name}}`
    );
  }
}

export const i18n = new LocaleStore();
