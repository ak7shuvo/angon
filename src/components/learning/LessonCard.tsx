import Link from "next/link";
import type { Lesson } from "@/types/content";

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Link
      href={`/learn/${lesson.instrumentSlug}/${lesson.slug}`}
      className="group grid gap-5 border-b border-[var(--line)] py-7 md:grid-cols-[70px_1fr_auto] md:items-center"
    >
      <span className="angon-typewriter text-[9px] text-[var(--ink-faded)]">
        {String(lesson.lessonNumber).padStart(2, "0")}
      </span>

      <div>
        <p className="mb-2 text-xs text-[var(--earth)]">
          {lesson.instrument} · {lesson.level}
        </p>

        <h3 className="angon-bangla text-xl transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
          {lesson.title}
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--ink-faded)]">
          {lesson.description}
        </p>
      </div>

      <div className="flex items-center gap-5">
        <span className="angon-typewriter text-[8px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
          {lesson.duration}
        </span>

        <span className="text-[var(--earth)]">
          →
        </span>
      </div>
    </Link>
  );
}
