"use client";

import { Avatar } from "@/components/atoms/Avatar";
import { InfoRow } from "@/components/atoms/InfoRow";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { Tag } from "@/components/atoms/Tag";
import { useI18n } from "@/components/providers/I18nProvider";

/**
 * Sidebar — Muestra avatar, info personal, idiomas, lenguajes y habilidades extra.
 */
export function Sidebar() {
  const { cv, t } = useI18n();
  const {
    personalInfo,
    contactInfo,
    languages,
    programmingLanguages,
    extraSkills,
  } = cv;

  return (
    <aside className="lg:fixed lg:top-4 lg:bottom-4 lg:left-4 lg:w-72 xl:w-80 z-30">
      <div className="flex flex-col gap-6 rounded-2xl bg-surface p-6 shadow-sm h-full overflow-y-auto cv-scroll">
        {/* Bloque de identidad */}
        <section className="flex flex-col items-center gap-3 text-center">
          <Avatar
            src={personalInfo.avatar}
            alt={`${t.profile.photoAlt} ${personalInfo.fullName}`}
            size="lg"
            online
          />
          <div>
            <h1 className="text-base font-semibold text-foreground">
              {personalInfo.fullName}
            </h1>
            <p className="text-xs text-muted">{personalInfo.title}</p>
          </div>
        </section>

        {/* Datos de contacto */}
        <section>
          <div className="flex flex-col">
            {contactInfo.map((info) => (
              <InfoRow
                key={info.label}
                label={info.label}
                value={info.value}
                highlight={info.label === "Freelance"}
              />
            ))}
          </div>
        </section>

        {/* Idiomas */}
        <section className="flex flex-col gap-3">
          <SidebarHeading>{t.sidebar.languages}</SidebarHeading>
          <div className="flex flex-col gap-3">
            {languages.map((lang) => (
              <ProgressBar
                key={lang.name}
                label={lang.name}
                value={lang.level}
              />
            ))}
          </div>
        </section>

        {/* Lenguajes de programación */}
        <section className="flex flex-col gap-3">
          <SidebarHeading>{t.sidebar.programming}</SidebarHeading>
          <div className="flex flex-col gap-3">
            {programmingLanguages.map((lang) => (
              <ProgressBar
                key={lang.name}
                label={lang.name}
                value={lang.level}
              />
            ))}
          </div>
        </section>

        {/* Habilidades extra */}
        <section className="flex flex-col gap-3">
          <SidebarHeading>{t.sidebar.extraSkills}</SidebarHeading>
          <div className="flex flex-wrap gap-1.5">
            {extraSkills.map((skill) => (
              <Tag key={skill.name}>{skill.name}</Tag>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}

/** Sub-átomo local para titulares dentro del sidebar. */
function SidebarHeading({ children }: { children: string }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground border-b border-border pb-2">
      {children}
    </h3>
  );
}
