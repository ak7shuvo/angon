"use client";

import { songs } from "@/data/music";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Artist } from "@/types/content";
import Breadcrumb from "@/components/content/Breadcrumb";
import Reveal from "@/components/ui/Reveal";
import SongCard from "@/components/music/SongCard";

export default function ArtistPageClient({ artist }: { artist: Artist }) {
  const { lang, t, pick } = useLanguage();

  const name = localizeText(lang, artist.name);
  const englishName = secondaryLabel(name, artist.englishName);

  const artistSongs = songs.filter(
    (song) => song.artist === artist.name.bn || song.artist === artist.name.en,
  );

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
            {
              label: { bn: "শিল্পী", en: "Artists" },
              href: "/music/artists",
            },
            { label: name },
          ]}
        />

        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <span
            aria-hidden="true"
            className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)] md:h-36 md:w-36"
          >
            <span className="angon-bangla text-5xl text-[var(--earth)] md:text-7xl">
              {name.charAt(0)}
            </span>
          </span>

          <div className="min-w-0">
            <span className="angon-archive-label">
              {localizeText(lang, artist.tradition)}
            </span>

            <h1 className="angon-page-title mt-3">{name}</h1>

            {englishName ? (
              <p className="angon-typewriter mt-2 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {englishName}
              </p>
            ) : null}
          </div>
        </div>

        <p className="angon-page-lead">
          {localizeText(lang, artist.shortBio)}
        </p>

        <div className="angon-meta">
          <span>{localizeText(lang, artist.region)}</span>
          <span>{localizeText(lang, artist.tradition)}</span>
          <span>
            {artistSongs.length} {t("counts.songs")}
          </span>
        </div>
      </header>

      {artistSongs.length > 0 ? (
        <section className="angon-band">
          <div className="angon-container angon-section">
            <h2 className="angon-h3">
              {pick("এই শিল্পীর গান", "Songs by this artist")}
            </h2>

            <div className="angon-grid-loose mt-8 md:grid-cols-3">
              {artistSongs.map((song, index) => (
                <Reveal key={song.slug} delay={index * 70}>
                  <SongCard song={song} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
