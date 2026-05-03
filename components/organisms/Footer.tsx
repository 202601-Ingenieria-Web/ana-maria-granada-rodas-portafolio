import { Heart } from "lucide-react";
import { personalInfo } from "@/data/cv-data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="rounded-2xl bg-foreground text-background p-6 md:p-8 text-center text-xs">
      <p className="flex items-center justify-center gap-1.5 flex-wrap">
        © {year} {personalInfo.fullName} · Hecho con Next.js, TypeScript y Tailwind.
      </p>
      <p className="mt-2 text-background/60">
        Todos los derechos reservados.
      </p>
    </footer>
  );
}
