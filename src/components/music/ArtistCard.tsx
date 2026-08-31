"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Artist } from "@/types/content";

export default function ArtistCard({ artist }: { artist: Artist }) {
  const { lang, t } = useLanguage();

  const name = localizeText(lang, artist.name);
  const secondary = secondaryLabel(
    name,
    lang === "en" ? artist.name.bn : artist.englishName,
  );

  return (
    <Link
      href={`/music/artists/${artist.slug}`}
      className="group angon-card flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)]"
        >
          <span className="angon-bangla text-xl text-[var(--earth)]">
            {name.charAt(0)}
          </span>
        </span>

        <span className="angon-typewriter uppercase tracking-[0.13em] text-[var(--ink-muted)]">
          {localizeText(lang, artist.region)}
        </span>
      </div>

      <h3 className="angon-card-title mt-8">{name}</h3>

      {secondary ? (
        <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          {secondary}
        </p>
      ) : null}

      <p className="angon-card-copy">{localizeText(lang, artist.shortBio)}</p>

      <span className="angon-link mt-auto pt-6">{t("common.artistPage")}</span>
    </Link>
  );
}
