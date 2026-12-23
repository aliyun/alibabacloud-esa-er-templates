import {
  createContext,
  createSignal,
  onMount,
  useContext,
  type Accessor,
  type JSX,
} from 'solid-js';

export type Locale = 'en' | 'zh';

const STORAGE_KEY = 'esa-solidstart-locale';

interface LocaleContextValue {
  locale: Accessor<Locale>;
  setLocale: (next: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: () => 'en' as Locale,
  setLocale: () => {},
});

export function LocaleProvider(props: { children: JSX.Element }) {
  const [locale, updateLocale] = createSignal<Locale>('en');

  onMount(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') {
        updateLocale(saved);
        document.documentElement.lang = saved === 'zh' ? 'zh-CN' : 'en';
      }
    } catch {
      // ignore storage errors
    }
  });

  function setLocale(next: Locale) {
    updateLocale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    } catch {
      // ignore storage errors
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {props.children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const { locale, setLocale } = useContext(LocaleContext);
  return {
    locale,
    setLocale,
    t: (en: string, zh: string) => (locale() === 'zh' ? zh : en),
  };
}
