"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { articles, heritage, places } from "@/data/editorial";
import { lessons } from "@/data/lessons";
import { artists, instruments, songs } from "@/data/music";
import { videos } from "@/data/watch";
import { useLanguage, type TranslationKey } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import { cn } from "@/lib/utils/cn";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";

type Group =
  | "songs"
  | "artists"
  | "instruments"
  | "places"
  | "heritage"
  | "films"
  | "lessons"
  | "writing";

type Entry = {
  id: string;
  group: Group;
  title: string;
  meta: string;
  href: string;
};

const groupOrder: Group[] = [
  "songs",
  "artists",
  "instruments",
  "places",
  "heritage",
  "films",
  "lessons",
  "writing",
];

/**
 * A single index of everything in the archive. This is the page the header's
 * "Explore" entry and the footer previously pointed at without one existing.
 */
export default function ExploreClient() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<Group | "all">("all");

  const entries = useMemo<Entry[]>(() => {
    const rows: Entry[] = [];

    for (const song of songs) {
      rows.push({
        id: `song-${song.slug}`,
        group: "songs",
        title: localizeText(lang, song.title),
        meta: localizeText(lang, song.tradition),
        href: `/music/lyrics/${song.slug}`,
      });
    }

    for (const artist of artists) {
      rows.push({
        id: `artist-${artist.slug}`,
        group: "artists",
        title: localizeText(lang, artist.name),
        meta: localizeText(lang, artist.region),
        href: `/music/artists/${artist.slug}`,
      });
    }

    for (const instrument of instruments) {
      rows.push({
        id: `instrument-${instrument.slug}`,
        group: "instruments",
        title: localizeText(lang, instrument.name),
        meta: localizeText(lang, instrument.category),
        href: `/music/instruments/${instrument.slug}`,
      });
    }

    for (const place of places) {
      rows.push({
        id: `place-${place.slug}`,
        group: "places",
        title: localizeText(lang, place.name),
        meta: localizeText(lang, place.region),
        href: `/tourism/${place.slug}`,
      });
    }

    for (const item of heritage) {
      rows.push({
        id: `heritage-${item.slug}`,
        group: "heritage",
        title: localizeText(lang, item.title),
        meta: localizeText(lang, item.category),
        href: `/heritage/${item.slug}`,
      });
    }

    for (const video of videos) {
      rows.push({
        id: `film-${video.slug}`,
        group: "films",
        title: video.title,
        meta: video.duration,
        href: `/watch/${video.slug}`,
      });
    }

    for (const lesson of lessons) {
      rows.push({
        id: `lesson-${lesson.slug}`,
        group: "lessons",
        title: localizeText(lang, lesson.title),
        meta: localizeText(lang, lesson.instrument),
        href: `/learn/${lesson.instrumentSlug}/${lesson.slug}`,
      });
    }

    for (const article of articles) {
      rows.push({
        id: `article-${article.slug}`,
        group: "writing",
        title: localizeText(lang, article.title),
        meta: article.date,
        href: `/journal/${article.slug}`,
      });
    }

    return rows;
  }, [lang]);

  const visible =
    active === "all"
      ? entries
      : entries.filter((entry) => entry.group === active);

  const filters: Array<{ key: Group | "all"; label: string }> = [
    { key: "all", label: t("explore.all") },
    ...groupOrder.map((group) => ({
      key: group,
      label: t(`counts.${group}` as TranslationKey),
    })),
  ];

  return (
    <main className="angon-page">
      <PageHeader
        label="The complete index"
        title={{ bn: "সব কিছু", en: "Everything" }}
        lead={{
          bn: "আঙনের সংগ্রহে যা কিছু আছে—গান, শিল্পী, বাদ্যযন্ত্র, স্থান, ঐতিহ্য, চলচ্চিত্র, পাঠ ও লেখা—এক পাতায়।",
          en: "Everything held in Angon — songs, artists, instruments, places, heritage, films, lessons and writing — on one page.",
        }}
        meta={[`${entries.length} ${t("explore.results")}`]}
      />

      <div className="angon-container pb-[var(--section-y-lg)]">
        <div
          role="group"
          aria-label={t("explore.filterLabel")}
          className="angon-category-strip"
        >
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActive(filter.key)}
              aria-pressed={active === filter.key}
              className={cn(
                "angon-category",
                active === filter.key &&
                  "border-[var(--earth)] bg-[var(--earth)] text-[var(--paper-light)]",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p className="angon-typewriter mt-6 uppercase tracking-[0.14em] text-[var(--ink-muted)]" aria-live="polite">
          {visible.length} {t("explore.results")}
        </p>

        {visible.length === 0 ? (
          <p className="angon-body mt-10">{t("explore.empty")}</p>
        ) : (
          <div className="angon-index mt-8">
            {visible.map((entry, index) => (
              <Reveal key={entry.id} delay={Math.min(index, 8) * 40}>
                <Link href={entry.href} className="angon-index-row group">
                  <span className="angon-index-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="angon-index-title transition-transform duration-300 group-hover:translate-x-1">
                    {entry.title}
                  </span>

                  <span className="angon-index-meta">{entry.meta}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
