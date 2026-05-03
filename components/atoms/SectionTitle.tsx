/**
 * SectionTitle — para encabezados de secciones del CV.
 */
type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export function SectionTitle({
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <header className={`flex flex-col gap-3 ${alignment}`}>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <span className="block h-1 w-12 rounded-full bg-accent" />
      {subtitle && (
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </header>
  );
}
