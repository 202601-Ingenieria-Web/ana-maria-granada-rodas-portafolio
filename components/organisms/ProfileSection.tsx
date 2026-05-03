"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Coffee, Sparkles } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Modal } from "@/components/molecules/Modal";
import { useI18n } from "@/components/providers/I18nProvider";

export function ProfileSection() {
  const [open, setOpen] = useState(false);
  const { cv, t } = useI18n();
  const { personalInfo } = cv;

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
              <Sparkles size={14} /> {t.profile.greeting}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-foreground">
              {personalInfo.fullName.split(" ").slice(0, 2).join(" ")}
              <br />
              <span className="text-accent">{personalInfo.title}</span>
            </h2>
              <span className="text-shadow-accent-soft text-shadow-md">{personalInfo.subtitle}</span>
              <p className="max-w-xl text-sm leading-relaxed text-muted">
              {personalInfo.shortBio}
            </p>
            <div>
              <Button
                size="lg"
                icon={<ArrowRight size={16} />}
                onClick={() => setOpen(true)}
              >
                {t.profile.cta}
              </Button>
            </div>
          </div>

          {/* Foto a altura completa de la sección, pegada al borde */}
          <div className="relative shrink-0 self-stretch flex items-end justify-center md:justify-end md:-my-10 md:-mr-10 lg:-my-12 lg:-mr-12">
            <Image
              src={personalInfo.avatar}
              alt={`${t.profile.photoAlt} ${personalInfo.fullName}`}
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
        title={t.profile.modalTitle}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-4 rounded-xl bg-accent-soft p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shrink-0">
              <Coffee size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">
                {t.profile.coffeeTitle}
              </h4>
              <p className="text-xs text-muted leading-relaxed mt-1">
                {t.profile.coffeeBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <InfoCard label={t.profile.labelEmail} value={personalInfo.email} />
            <InfoCard
              label={t.profile.labelLocation}
              value={personalInfo.residence}
            />
            <InfoCard
              label={t.profile.labelAvailability}
              value={t.profile.availabilityValue}
            />
            <InfoCard
              label={t.profile.labelLanguages}
              value={t.profile.languagesValue}
            />
          </div>

          <p className="text-xs text-center text-muted italic mt-2">
            {t.profile.quote}
          </p>

          <div className="flex justify-center pt-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-medium uppercase tracking-wide text-white hover:bg-accent-strong transition-colors"
            >
              {t.profile.sendEmail} <ArrowRight size={14} />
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
