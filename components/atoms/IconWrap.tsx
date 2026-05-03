import type { ReactNode } from "react";

/**
 * IconWrap — envuelve un ícono dentro de un cuadrado redondeado.
 */
type IconWrapProps = {
  children: ReactNode;
  variant?: "soft" | "solid";
  size?: "md" | "lg";
};

export function IconWrap({
  children,
  variant = "soft",
  size = "md",
}: IconWrapProps) {
  const dim = size === "lg" ? "h-16 w-16" : "h-12 w-12";
  const palette =
    variant === "solid"
      ? "bg-accent text-white"
      : "bg-accent-soft text-accent-strong";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-2xl ${dim} ${palette} shadow-sm`}
    >
      {children}
    </span>
  );
}
