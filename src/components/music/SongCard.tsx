"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Song } from "@/types/content";

export default function SongCard({ song }: { song: Song }) {
  const { lang, t } = useLanguage();

  const title = localizeText(lang, song.title);
  const secondary = secondaryLabel(
    title,
    lang === "en" ? song.title.bn : song.englishTitle,
  );

  return (
    <Link
      href={`/music/lyrics/${song.slug}`}
      className="group angon-card flex h-full flex-col justify-between"
    >
      <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.13em] text-[var(--ink-muted)]">
        <span>{localizeText(lang, song.tradition)}</span>
        <span>{localizeText(lang, song.region)}</span>
      </div>

      <div className="mt-12">
        <p className="mb-2 text-[0.9rem] text-[var(--earth)]">
          {song.artist ?? t("common.traditional")}
        </p>

        <h3 className="angon-bangla text-2xl leading-[1.4]">{title}</h3>

        {secondary ? (
          <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {secondary}
          </p>
        ) : null}

        <p className="angon-card-copy">{localizeText(lang, song.description)}</p>

        <span className="angon-link mt-6">{t("common.lyrics")}</span>
      </div>
    </Link>
  );
}
