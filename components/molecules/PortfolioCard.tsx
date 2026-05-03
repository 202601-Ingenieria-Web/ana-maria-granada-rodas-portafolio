"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/atoms/BrandIcons";
import { Button } from "@/components/atoms/Button";
import { Tag } from "@/components/atoms/Tag";
import { Modal } from "@/components/molecules/Modal";
import { useI18n } from "@/components/providers/I18nProvider";
import type { Project } from "@/data/cv-data";

/**
 * PortfolioCard — combina imagen, texto y un Modal.
 * El botón "Saber más" abre un diálogo con la descripción extendida del proyecto.
 */
export function PortfolioCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  return (
    <>
      <article className="snap-start shrink-0 w-72 sm:w-80 flex flex-col rounded-2xl bg-surface overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Imagen del proyecto. SVG ligero que se adapta al ancho. */}
        <div className="relative h-40 w-full bg-accent-soft overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 90vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col gap-3 p-5 grow">
          <h4 className="font-semibold text-foreground">{project.title}</h4>
          <p className="text-xs leading-relaxed text-muted line-clamp-3">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.stack.slice(0, 3).map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="mt-auto pt-3">
            <Button
              variant="ghost"
              size="sm"
              icon={<ArrowRight size={14} />}
              onClick={() => setOpen(true)}
              className="!px-0 !uppercase !tracking-wider !text-accent-strong hover:!bg-transparent hover:!underline"
            >
              {t.portfolio.readMore}
            </Button>
          </div>
        </div>
      </article>

      <Modal open={open} onClose={() => setOpen(false)} title={project.title}>
        <div className="flex flex-col gap-5">
          <div className="relative h-48 w-full overflow-hidden rounded-xl bg-accent-soft">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="600px"
              className="object-cover"
            />
          </div>

          <p className="text-sm leading-relaxed text-foreground">
            {project.longDescription}
          </p>

          <div>
            <h6 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
              {t.portfolio.stack}
            </h6>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} tone="solid">
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-white hover:bg-black transition-colors"
              >
                <GithubIcon size={16} />
                {t.portfolio.viewCode}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-accent-strong hover:bg-accent-soft transition-colors"
              >
                <ExternalLink size={16} />
                {t.portfolio.viewDemo}
              </a>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
