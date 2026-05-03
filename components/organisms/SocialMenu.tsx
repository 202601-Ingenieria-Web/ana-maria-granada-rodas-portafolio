"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/atoms/BrandIcons";
import { LocaleToggle } from "@/components/atoms/LocaleToggle";
import { SocialIcon } from "@/components/atoms/SocialIcon";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { useI18n } from "@/components/providers/I18nProvider";

const iconFor = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: GithubIcon,
  email: Mail,
  instagram: Mail,
} as const;

export function SocialMenu() {
  const { cv, t } = useI18n();
  const { socialLinks, personalInfo } = cv;

  return (
    <nav
      aria-label={t.socialMenu.ariaLabel}
      className="lg:fixed lg:top-1/2 lg:right-4 lg:-translate-y-1/2 z-30"
    >
      <div className="flex lg:flex-col items-center justify-center gap-3 rounded-full lg:rounded-2xl bg-surface px-4 py-3 lg:px-3 lg:py-4 shadow-sm">
        <span className="hidden lg:block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted -rotate-90 mb-2 mt-2">
          {t.socialMenu.title}
        </span>

        {socialLinks.map((link) => {
          const Icon = iconFor[link.name];
          return (
            <SocialIcon
              key={link.name}
              href={link.url}
              label={link.name.charAt(0).toUpperCase() + link.name.slice(1)}
            >
              <Icon size={18} />
            </SocialIcon>
          );
        })}

        <SocialIcon href={`mailto:${personalInfo.email}`} label={t.socialMenu.email}>
          <Mail size={18} strokeWidth={1.75} />
        </SocialIcon>

        <span className="hidden lg:block h-px w-6 bg-border my-1" aria-hidden />

        <LocaleToggle />
        <ThemeToggle />
      </div>
    </nav>
  );
}
