"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Coffee, Sparkles } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Modal } from "@/components/molecules/Modal";
import { personalInfo } from "@/data/cv-data";

export function ProfileSection() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="profile"
        className="overflow-hidden rounded-2xl bg-surface p-6 md:p-10 lg:p-12 shadow-sm animate-fade-in-up"
      >
        <div className="flex flex-col-reverse md:flex-row md:items-stretch gap-8">
          {/* Texto principal */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-strong inline-flex items-center gap-2">
              <Sparkles size={14} /> Hola, soy
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-foreground">
              {personalInfo.fullName.split(" ").slice(0, 2).join(" ")}
              <br />
              <span className="text-accent">
                {personalInfo.title}
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              {personalInfo.shortBio}
            </p>
            <div>
              <Button
                size="lg"
                icon={<ArrowRight size={16} />}
                onClick={() => setOpen(true)}
              >
                Contrátame
              </Button>
            </div>
          </div>

          {/* Foto a altura completa de la sección, pegada al borde */}
          <div className="relative shrink-0 self-stretch flex items-end justify-center md:justify-end md:-my-10 md:-mr-10 lg:-my-12 lg:-mr-12">
            <Image
              src={personalInfo.avatar}
              alt={`Foto de ${personalInfo.fullName}`}
              width={600}
              height={900}
              className="h-full w-auto object-contain object-bottom"
              priority
            />
          </div>
        </div>
      </section>

      {/* Modal creativo del CTA */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="¡Hablemos de tu proyecto!"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-4 rounded-xl bg-accent-soft p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shrink-0">
              <Coffee size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">
                ¿Un café virtual?
              </h4>
              <p className="text-xs text-muted leading-relaxed mt-1">
                Cuéntame qué tienes en mente y armemos algo increíble juntos.
                Respondo en menos de 24 horas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <InfoCard label="Email" value={personalInfo.email} />
            <InfoCard label="Ubicación" value={personalInfo.residence} />
            <InfoCard label="Disponibilidad" value="Freelance / Tiempo completo" />
            <InfoCard label="Idiomas" value="Español · Inglés" />
          </div>

          <p className="text-xs text-center text-muted italic mt-2">
            “La mejor forma de predecir el futuro es construirlo.” — Alan Kay
          </p>

          <div className="flex justify-center pt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-medium uppercase tracking-wide text-white hover:bg-accent-strong transition-colors"
            >
              Enviar email <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
        {label}
      </p>
      <p className="text-sm font-medium text-foreground mt-1 break-words">
        {value}
      </p>
    </div>
  );
}
