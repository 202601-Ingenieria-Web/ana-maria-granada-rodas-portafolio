import type { ReactNode } from "react";

/**
 * SocialIcon — para los íconos sociales fijos a la derecha.
 * Reutiliza el mismo contenedor circular para todas las redes.
 */
type SocialIconProps = {
  href: string;
  label: string;
  children: ReactNode;
};

export function SocialIcon({ href, label, children }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-sm transition-all duration-200 hover:bg-accent-strong hover:scale-110 hover:shadow-md"
    >
      <span className="transition-transform duration-200 group-hover:rotate-6">
        {children}
      </span>
    </a>
  );
}
