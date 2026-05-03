"use client";

import { useI18n } from "@/components/providers/I18nProvider";

export function Footer() {
  const year = new Date().getFullYear();
  const { cv, t } = useI18n();
  return (
    <footer className="rounded-2xl bg-foreground text-background p-6 md:p-8 text-center text-xs">
      <p className="flex items-center justify-center gap-1.5 flex-wrap">
        © {year} {cv.personalInfo.fullName} · {t.footer.madeWith}
      </p>
      <p className="mt-2 text-background/60">{t.footer.rights}</p>
    </footer>
  );
}
