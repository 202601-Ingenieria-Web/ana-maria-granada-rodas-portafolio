import { SectionTitle } from "@/components/atoms/SectionTitle";
import { KnowledgeCard } from "@/components/molecules/KnowledgeCard";
import { knowledgeList } from "@/data/cv-data";

/**
 * KnowledgeSection — organismo que muestra una las cards con conocimientos.
 */
export function KnowledgeSection() {
  return (
    <section
      id="Knowledge"
      className="rounded-2xl bg-surface p-6 md:p-10 shadow-sm flex flex-col gap-8"
    >
      <SectionTitle
        title="Mis Conocimientos"
        subtitle="Áreas en las que me especializo y donde combino diseño, lógica y experiencia de usuario."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {knowledgeList.map((item) => (
          <KnowledgeCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
