"use client";

import { useI18n } from "@/components/providers/I18nProvider";

/**
 * LocaleToggle — alterna entre español e inglés.
 * Muestra un badge con la abreviatura del idioma activo.
 */
export function LocaleToggle() {
  const { locale, setLocale, t } = useI18n();
  const next = locale === "es" ? "en" : "es";

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={t.locale.switchTo}
      title={t.locale.switchTo}
      className="group flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-sm transition-all duration-200 hover:bg-accent-strong hover:scale-110 hover:shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
    >
      <span className="text-[11px] font-bold tracking-wider transition-transform duration-200 group-hover:rotate-6">
        {t.locale.label}
      </span>
    </button>
  );
}
