import { Tag } from "@/components/atoms/Tag";
import type { Education } from "@/data/cv-data";

/**
 * EducationCard — muestra la entrada del recorrido académico.
 */
export function EducationCard({ item }: { item: Education }) {
  return (
    <article className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-6 border-b border-border last:border-b-0">
      <div className="flex flex-col gap-2">
        <h4 className="font-semibold text-foreground">{item.institution}</h4>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>{item.status}</span>
          <Tag>{item.period}</Tag>
        </div>
      </div>
      <div className="md:col-span-2 flex flex-col gap-2">
        <h5 className="font-medium text-foreground">{item.degree}</h5>
        <p className="text-xs leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  );
}
