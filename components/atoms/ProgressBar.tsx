/**
 * ProgressBar — para mostrar nivel de dominio.
 */
type ProgressBarProps = {
  label: string;
  value: number;
  showPercent?: boolean;
};

export function ProgressBar({
  label,
  value,
  showPercent = true,
}: ProgressBarProps) {
  // Aseguramos que el valor esté entre 0 y 100.
  const safe = Math.min(100, Math.max(0, value));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">{label}</span>
        {showPercent && (
          <span className="font-semibold text-accent-strong">{safe}%</span>
        )}
      </div>
      <div
        className="h-1.5 w-full rounded-full bg-border overflow-hidden"
        role="progressbar"
        aria-valuenow={safe}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full bg-accent animate-grow-x"
          style={{ width: `${safe}%` }}
        />
      </div>
    </div>
  );
}
