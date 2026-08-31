import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { lessons } from "@/data/lessons";
import { instruments } from "@/data/music";
import LessonDetail from "./LessonDetail";

export function generateStaticParams() {
  return lessons.map((lesson) => ({
    instrument: lesson.instrumentSlug,
    lesson: lesson.slug,
  }));
}

function findLesson(instrument: string, slug: string) {
  return lessons.find(
    (entry) => entry.instrumentSlug === instrument && entry.slug === slug,
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ instrument: string; lesson: string }>;
}): Promise<Metadata> {
  const { instrument, lesson: lessonSlug } = await params;
  const lesson = findLesson(instrument, lessonSlug);

  if (!lesson) return {};

  return {
    title: lesson.title.bn,
    description: lesson.description.bn,
    alternates: { canonical: `/learn/${instrument}/${lesson.slug}` },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ instrument: string; lesson: string }>;
}) {
  const { instrument: instrumentSlug, lesson: lessonSlug } = await params;
  const lesson = findLesson(instrumentSlug, lessonSlug);

  if (!lesson) notFound();

  const instrument = instruments.find(
    (entry) => entry.slug === lesson.instrumentSlug,
  );

  const siblings = lessons
    .filter((entry) => entry.instrumentSlug === lesson.instrumentSlug)
    .sort((a, b) => a.lessonNumber - b.lessonNumber);

  return (
    <LessonDetail
      lesson={lesson}
      instrumentSlug={instrumentSlug}
      instrumentName={instrument?.name}
      siblings={siblings}
    />
  );
}
