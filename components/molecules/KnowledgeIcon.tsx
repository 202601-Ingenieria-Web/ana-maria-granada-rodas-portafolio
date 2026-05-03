import {
  Code2,
  Palette,
  Repeat,
  Workflow,
  Radio,
  Database,
} from "lucide-react";
import type { Knowledge } from "@/data/cv-data";

/**
 * KnowledgeIcon — mapea cada tipo de conocimiento a un ícono.
 * Se mantiene separado para que el Card sea agnóstico al ícono.
 */
const iconMap: Record<Knowledge["iconKey"], typeof Code2> = {
  web: Code2,
  ui: Palette,
  transactions: Repeat,
  workers: Workflow,
  events: Radio,
  database: Database,
};

export function KnowledgeIcon({ iconKey }: { iconKey: Knowledge["iconKey"] }) {
  const Icon = iconMap[iconKey];
  return <Icon size={28} strokeWidth={1.75} />;
}
