"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import type { Lesson } from "@/types/content";

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  const { lang } = useLanguage();

  return (
    <Link
      href={`/learn/${lesson.instrumentSlug}/${lesson.slug}`}
      className="group grid gap-4 border-b border-[var(--line)] py-6 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-8"
    >
      <span className="angon-typewriter text-[var(--ink-muted)]">
        {String(lesson.lessonNumber).padStart(2, "0")}
      </span>

      <div>
        <p className="mb-1.5 text-[0.9rem] text-[var(--earth)]">
          {localizeText(lang, lesson.instrument)} · {lesson.level}
        </p>

        <h3 className="angon-bangla inline-block text-xl transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
          {localizeText(lang, lesson.title)}
        </h3>

        <p className="angon-card-copy">
          {localizeText(lang, lesson.description)}
        </p>
      </div>

      <span className="angon-typewriter uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        {lesson.duration}
      </span>
    </Link>
  );
}
