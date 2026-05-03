"use client";

import { SectionTitle } from "@/components/atoms/SectionTitle";
import { EducationCard } from "@/components/molecules/EducationCard";
import { useI18n } from "@/components/providers/I18nProvider";

export function EducationSection() {
  const { cv, t } = useI18n();

  return (
    <section
      id="education"
      className="rounded-2xl bg-surface p-6 md:p-10 shadow-sm flex flex-col gap-6"
    >
      <SectionTitle title={t.education.title} subtitle={t.education.subtitle} />
      <div className="flex flex-col">
        {cv.educationList.map((edu) => (
          <EducationCard key={edu.institution} item={edu} />
        ))}
      </div>
    </section>
  );
}
