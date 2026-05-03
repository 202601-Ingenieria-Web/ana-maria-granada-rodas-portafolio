"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { PortfolioCard } from "@/components/molecules/PortfolioCard";
import { useI18n } from "@/components/providers/I18nProvider";

export function PortfolioSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { cv, t } = useI18n();

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * dir;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      id="portfolio"
      className="rounded-2xl bg-surface p-6 md:p-10 shadow-sm flex flex-col gap-6"
    >
      <SectionTitle title={t.portfolio.title} subtitle={t.portfolio.subtitle} />

      <div className="relative">
        {/* Botones de navegación del carrusel */}
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label={t.portfolio.prev}
          className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-surface text-foreground shadow-md hover:bg-accent hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label={t.portfolio.next}
          className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-surface text-foreground shadow-md hover:bg-accent hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar scroll-smooth"
        >
          {cv.projects.map((project) => (
            <PortfolioCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
