import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Locale = 'en' | 'zh';
const storageKey = 'esa-tanstack-locale';
const LocaleContext = createContext({ locale: 'en' as Locale, setLocale: (_locale: Locale) => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>('en');

  useEffect(() => {
    if (localStorage.getItem(storageKey) === 'zh') updateLocale('zh');
  }, []);

  function setLocale(next: Locale) {
    updateLocale(next);
    localStorage.setItem(storageKey, next);
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const { locale, setLocale } = useContext(LocaleContext);
  return { locale, setLocale, t: (english: string, chinese: string) => locale === 'zh' ? chinese : english };
}
