"use client";

import { articles, heritage, places } from "@/data/editorial";
import { lessons } from "@/data/lessons";
import { artists, instruments, songs } from "@/data/music";
import { videos } from "@/data/watch";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import Hero from "./Hero";
import WorldsGrid from "./WorldsGrid";

/**
 * Hero plus the worlds grid. Counts are derived from the archive itself, so
 * they can never drift out of step with the content.
 */
export default function HomeIntro() {
  const { t } = useLanguage();

  const counts = {
    songs: `${songs.length} ${t("counts.songs")}`,
    artists: `${artists.length} ${t("counts.artists")}`,
    instruments: `${instruments.length} ${t("counts.instruments")}`,
    places: `${places.length} ${t("counts.places")}`,
    heritage: `${heritage.length} ${t("counts.heritage")}`,
    films: `${videos.length} ${t("counts.films")}`,
    lessons: `${lessons.length} ${t("counts.lessons")}`,
    writing: `${articles.length} ${t("counts.writing")}`,
  };

  return (
    <>
      <Hero
        counts={[
          counts.songs,
          counts.artists,
          counts.instruments,
          counts.films,
          counts.writing,
        ]}
      />

      <section id="explore" className="angon-container angon-section-lg">
        <Reveal className="mb-10 max-w-3xl md:mb-14">
          <span className="angon-archive-label">
            {t("home.exploreEyebrow")}
          </span>

          <h2 className="angon-h2 mt-4">{t("home.exploreTitle")}</h2>

          <p className="angon-body mt-5">{t("home.exploreDescription")}</p>
        </Reveal>

        <WorldsGrid counts={counts} />
      </section>
    </>
  );
}
