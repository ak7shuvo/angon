"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import type { LocalizedText } from "@/types/content";

type SectionIntroProps = {
  label?: string;
  title: LocalizedText;
  copy?: LocalizedText;
};

/** Two-column section opener used inside pages, below the page header. */
export default function SectionIntro({
  label,
  title,
  copy,
}: SectionIntroProps) {
  const { lang } = useLanguage();

  return (
    <header className="angon-section-intro">
      <div>
        {label ? <span className="angon-archive-label">{label}</span> : null}

        <h2 className="angon-section-intro-title">
          {localizeText(lang, title)}
        </h2>
      </div>

      {copy ? (
        <p className="angon-section-intro-copy">{localizeText(lang, copy)}</p>
      ) : null}
    </header>
  );
}
