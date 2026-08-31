"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Place } from "@/types/editorial";

export default function PlaceCard({ place }: { place: Place }) {
  const { lang, t } = useLanguage();

  const name = localizeText(lang, place.name);
  const secondary = secondaryLabel(
    name,
    lang === "en" ? place.name.bn : place.englishName,
  );

  return (
    <Link
      href={`/tourism/${place.slug}`}
      className="group angon-card flex h-full flex-col justify-between"
    >
      <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.13em]">
        <span className="text-[var(--earth)]">
          {localizeText(lang, place.type)}
        </span>

        <span className="text-[var(--ink-muted)]">
          {localizeText(lang, place.region)}
        </span>
      </div>

      <div className="mt-12">
        <h3 className="angon-bangla text-3xl">{name}</h3>

        {secondary ? (
          <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {secondary}
          </p>
        ) : null}

        <p className="angon-card-copy">{localizeText(lang, place.excerpt)}</p>

        <span className="angon-link mt-6">{t("common.knowThePlace")}</span>
      </div>
    </Link>
  );
}
