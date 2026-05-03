/**
 * Tag — para mostrar tecnologías / habilidades extra.
 */
type TagProps = {
  children: string;
  tone?: "soft" | "solid";
};

export function Tag({ children, tone = "soft" }: TagProps) {
  const palette =
    tone === "solid"
      ? "bg-accent text-white"
      : "bg-accent-soft text-accent-strong";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium tracking-wide ${palette}`}
    >
      {children}
    </span>
  );
}
