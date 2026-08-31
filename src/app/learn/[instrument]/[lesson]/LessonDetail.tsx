"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import type { Lesson, LocalizedText } from "@/types/content";
import Breadcrumb from "@/components/content/Breadcrumb";

/** Lesson detail. `LessonCard` linked here before the route existed. */
export default function LessonDetail({
  lesson,
  instrumentSlug,
  instrumentName,
  siblings,
}: {
  lesson: Lesson;
  instrumentSlug: string;
  instrumentName?: LocalizedText;
  siblings: Lesson[];
}) {
  const { lang, t, pick } = useLanguage();

  const title = localizeText(lang, lesson.title);
  const instrument = instrumentName
    ? localizeText(lang, instrumentName)
    : localizeText(lang, lesson.instrument);

  const index = siblings.findIndex((entry) => entry.slug === lesson.slug);
  const previous = index > 0 ? siblings[index - 1] : undefined;
  const next = index < siblings.length - 1 ? siblings[index + 1] : undefined;

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "শেখা", en: "Learn" }, href: "/learn" },
            {
              label: instrument,
              href: `/music/instruments/${instrumentSlug}`,
            },
            { label: title },
          ]}
        />

        <p>
          <span className="angon-archive-label">
            {pick("পাঠ", "Lesson")} {String(lesson.lessonNumber).padStart(2, "0")}
          </span>
        </p>

        <h1 className="angon-page-title">{title}</h1>

        <p className="angon-page-lead">
          {localizeText(lang, lesson.description)}
        </p>

        <div className="angon-meta">
          <span>{instrument}</span>
          <span>{lesson.level}</span>
          <span>{lesson.duration}</span>
        </div>
      </header>

      <div className="angon-band">
        <div className="angon-container angon-section">
          <div className="angon-notice max-w-[68ch]">
            <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--earth)]">
              {t("auth.prototypeBadge")}
            </p>

            <p className="mt-2">
              {pick(
                "এই পাঠের বিস্তারিত উপকরণ—ভিডিও, notation, অনুশীলন ও অডিও—এখনও যুক্ত করা হয় নাই। পাঠের কাঠামো ও পরিচিতি এখানে রাখা হইয়াছে; শিক্ষণ-উপকরণ যুক্ত হইলে এই পাতাতেই দেখা যাইবে।",
                "The full teaching material for this lesson — video, notation, exercises and audio — has not been added yet. The lesson's structure and introduction are here; the material will appear on this same page once it exists.",
              )}
            </p>
          </div>
        </div>
      </div>

      <nav
        aria-label={pick("পাঠ নেভিগেশন", "Lesson navigation")}
        className="angon-container angon-section"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {previous ? (
            <Link
              href={`/learn/${previous.instrumentSlug}/${previous.slug}`}
              className="angon-card"
            >
              <span className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {pick("পূর্ববর্তী পাঠ", "Previous lesson")}
              </span>

              <p className="angon-card-title mt-3">
                {localizeText(lang, previous.title)}
              </p>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/learn/${next.instrumentSlug}/${next.slug}`}
              className="angon-card md:text-right"
            >
              <span className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {pick("পরবর্তী পাঠ", "Next lesson")}
              </span>

              <p className="angon-card-title mt-3">
                {localizeText(lang, next.title)}
              </p>
            </Link>
          ) : null}
        </div>
      </nav>
    </main>
  );
}
