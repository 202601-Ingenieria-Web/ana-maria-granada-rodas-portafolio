"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getCvDataset,
  getDictionary,
  type CvDataset,
  type Dictionary,
  type Locale,
} from "@/data/i18n";

type I18nContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  cv: CvDataset;
  t: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  // Sincroniza con el valor que el script inline puso en <html lang>.
  useEffect(() => {
    const fromHtml = document.documentElement.lang;
    if (fromHtml === "en" || fromHtml === "es") {
      setLocaleState(fromHtml);
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    document.documentElement.lang = next;
    try {
      localStorage.setItem("locale", next);
    } catch {}
    setLocaleState(next);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      cv: getCvDataset(locale),
      t: getDictionary(locale),
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside <I18nProvider>");
  }
  return ctx;
}
