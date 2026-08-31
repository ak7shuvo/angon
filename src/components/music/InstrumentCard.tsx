"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Instrument } from "@/types/content";

export default function InstrumentCard({
  instrument,
}: {
  instrument: Instrument;
}) {
  const { lang, t } = useLanguage();

  const name = localizeText(lang, instrument.name);
  const secondary = secondaryLabel(
    name,
    lang === "en" ? instrument.name.bn : instrument.englishName,
  );

  return (
    <Link
      href={`/music/instruments/${instrument.slug}`}
      className="group angon-card flex h-full flex-col justify-between overflow-hidden bg-[var(--paper-dark)]"
    >
      <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.13em]">
        <span className="text-[var(--ink-muted)]">
          {localizeText(lang, instrument.category)}
        </span>

        {secondary ? (
          <span className="text-[var(--earth)]">{secondary}</span>
        ) : null}
      </div>

      <div className="mt-12">
        <h3 className="angon-bangla text-3xl">{name}</h3>

        <p className="mt-2 text-[0.9rem] text-[var(--ink-muted)]">
          {localizeText(lang, instrument.origin)}
        </p>

        <p className="angon-card-copy">
          {localizeText(lang, instrument.description)}
        </p>

        <span className="angon-link mt-6">{t("common.learnMore")}</span>
      </div>
    </Link>
  );
}
