import { notFound } from "next/navigation";
import Breadcrumb from "@/components/content/Breadcrumb";
import { instruments } from "@/data/music";
import { lessons } from "@/data/lessons";
import LessonCard from "@/components/learning/LessonCard";

export function generateStaticParams() {
  return instruments.map((instrument) => ({
    slug: instrument.slug,
  }));
}

export default async function InstrumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const instrument = instruments.find(
    (item) => item.slug === slug,
  );

  if (!instrument) {
    notFound();
  }

  const instrumentLessons = lessons.filter(
    (lesson) => lesson.instrumentSlug === instrument.slug,
  );

  return (
    <main className="angon-detail">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb
          items={[
            { label: "সংগীত", href: "/music" },
            { label: "বাদ্যযন্ত্র" },
            { label: instrument.name },
          ]}
        />

        <div className="mt-16 grid gap-14 md:grid-cols-[0.8fr_1.2fr]">

          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden border border-[var(--line)] bg-[var(--paper-dark)]">
            <div className="absolute h-64 w-64 rounded-full border border-[var(--earth)] opacity-10" />

            <span className="angon-bangla relative text-7xl text-[var(--earth)] md:text-9xl">
              {instrument.name}
            </span>
          </div>

          <div>
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              {instrument.category}
            </p>

            <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
              {instrument.name}
            </h1>

            <p className="angon-typewriter mt-3 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
              {instrument.englishName}
            </p>

            <p className="angon-serif mt-8 max-w-2xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
              {instrument.description}
            </p>

            <div className="mt-8 text-sm text-[var(--ink-faded)]">
              উৎস / পরিসর: {instrument.origin}
            </div>
          </div>

        </div>

      </section>

      {instrumentLessons.length > 0 ? (
        <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
          <div className="angon-container py-20 md:py-28">

            <p className="angon-typewriter mb-4 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Learn {instrument.englishName}
            </p>

            <h2 className="angon-bangla text-3xl md:text-4xl">
              এই বাদ্যযন্ত্র শিখুন
            </h2>

            <div className="mt-8">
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
