import { IconWrap } from "@/components/atoms/IconWrap";
import { KnowledgeIcon } from "@/components/molecules/KnowledgeIcon";
import type { Knowledge } from "@/data/cv-data";

/**
 * KnowledgeCard — molécula que combina IconWrap + texto.
 * Se usa una vez por cada conocimiento mostrado.
 */
export function KnowledgeCard({ item }: { item: Knowledge }) {
  return (
    <article className="group flex flex-col items-center text-center gap-4 rounded-2xl bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <IconWrap size="lg">
        <KnowledgeIcon iconKey={item.iconKey} />
      </IconWrap>
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold text-foreground">{item.title}</h3>
        <p className="text-xs leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  );
}
