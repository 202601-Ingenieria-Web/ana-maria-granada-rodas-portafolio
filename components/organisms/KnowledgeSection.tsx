"use client";

import { SectionTitle } from "@/components/atoms/SectionTitle";
import { KnowledgeCard } from "@/components/molecules/KnowledgeCard";
import { useI18n } from "@/components/providers/I18nProvider";

export function KnowledgeSection() {
  const { cv, t } = useI18n();

  return (
    <section
      id="Knowledge"
      className="rounded-2xl bg-surface p-6 md:p-10 shadow-sm flex flex-col gap-8"
    >
      <SectionTitle title={t.knowledge.title} subtitle={t.knowledge.subtitle} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cv.knowledgeList.map((item) => (
          <KnowledgeCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
