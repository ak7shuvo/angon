"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import { cn } from "@/lib/utils/cn";
import type { LocalizedText } from "@/types/content";
import Reveal from "@/components/ui/Reveal";

type HomeSectionProps = {
  label: string;
  title: LocalizedText;
  description?: LocalizedText;
  href: string;
  linkLabel?: LocalizedText;
  children: ReactNode;
  /** Alternating paper tone, so adjacent sections stay distinguishable. */
  tone?: "paper" | "band" | "earth";
  id?: string;
};

/**
 * One section shell for the whole homepage. Having a single component here is
 * what keeps heading sizes and vertical rhythm identical between panels.
 */
export default function HomeSection({
  label,
  title,
  description,
  href,
  linkLabel,
  children,
  tone = "paper",
  id,
}: HomeSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section
      id={id}
      className={cn(
        tone === "band" && "angon-band",
        tone === "earth" && "bg-[var(--earth-dark)] text-[var(--paper)]",
      )}
    >
      <div className="angon-container angon-section-lg">
        <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span
              className={cn(
                "angon-archive-label",
                tone === "earth" && "text-[var(--dust)]",
              )}
            >
              {label}
            </span>

            <h2 className="angon-h2 mt-4">{localizeText(lang, title)}</h2>

            {description ? (
              <p
                className={cn(
                  "angon-body mt-5",
                  tone === "earth" && "text-[rgba(247,240,227,0.72)]",
                )}
              >
                {localizeText(lang, description)}
              </p>
            ) : null}
          </div>

          <Link
            href={href}
            className={cn(
              "angon-link shrink-0",
              tone === "earth" && "text-[var(--dust)]",
            )}
          >
            {linkLabel ? localizeText(lang, linkLabel) : t("common.viewAll")}
          </Link>
        </Reveal>

        {children}
      </div>
    </section>
  );
}
