import { SectionTitle } from "@/components/atoms/SectionTitle";
import { EducationCard } from "@/components/molecules/EducationCard";
import { educationList } from "@/data/cv-data";

/**
 * EducationSection — organismo con la línea de tiempo académica.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      className="rounded-2xl bg-surface p-6 md:p-10 shadow-sm flex flex-col gap-6"
    >
      <SectionTitle
        title="Educación"
        subtitle="Formación académica y certificaciones que respaldan mi camino en el desarrollo de software."
      />
      <div className="flex flex-col">
        {educationList.map((edu) => (
          <EducationCard key={edu.institution} item={edu} />
        ))}
      </div>
    </section>
  );
}
