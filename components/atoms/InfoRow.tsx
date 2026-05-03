/**
 * InfoRow — para mostrar una clave/valor en el sidebar.
 */
type InfoRowProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export function InfoRow({ label, value, highlight = false }: InfoRowProps) {
  return (
    <div className="flex items-start justify-between gap-3 text-xs py-2 border-b border-border last:border-b-0">
      <span className="font-semibold text-foreground">{label}</span>
      <span
        className={`text-right ${
          highlight ? "font-semibold text-accent-strong" : "text-muted"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
