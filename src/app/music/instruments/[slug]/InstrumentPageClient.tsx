"use client";

import { lessons } from "@/data/lessons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Instrument } from "@/types/content";
import Breadcrumb from "@/components/content/Breadcrumb";
import LessonCard from "@/components/learning/LessonCard";

export default function InstrumentPageClient({
  instrument,
}: {
  instrument: Instrument;
}) {
  const { lang, t, pick } = useLanguage();

  const name = localizeText(lang, instrument.name);
  const englishName = secondaryLabel(name, instrument.englishName);

  const instrumentLessons = lessons
    .filter((lesson) => lesson.instrumentSlug === instrument.slug)
    .sort((a, b) => a.lessonNumber - b.lessonNumber);

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
            {
              label: { bn: "বাদ্যযন্ত্র", en: "Instruments" },
              href: "/music/instruments",
            },
            { label: name },
          ]}
        />

        <p>
          <span className="angon-archive-label">
            {localizeText(lang, instrument.category)}
          </span>
        </p>

        <h1 className="angon-page-title">{name}</h1>

        {englishName ? (
          <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {englishName}
          </p>
        ) : null}

        <p className="angon-page-lead">
          {localizeText(lang, instrument.description)}
        </p>

        <div className="angon-meta">
          <span>{localizeText(lang, instrument.origin)}</span>
          <span>
            {instrumentLessons.length} {t("counts.lessons")}
          </span>
        </div>
      </header>

      {instrumentLessons.length > 0 ? (
        <section className="angon-band">
          <div className="angon-container angon-section">
            <h2 className="angon-h3">
              {pick("এই বাদ্যযন্ত্র শিখুন", "Learn this instrument")}
            </h2>

            <div className="mt-8 border-t border-[var(--line)]">
              {instrumentLessons.map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
