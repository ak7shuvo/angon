import Breadcrumb from "@/components/content/Breadcrumb";
import InstrumentCard from "@/components/music/InstrumentCard";
import LessonCard from "@/components/learning/LessonCard";
import { instruments } from "@/data/music";
import { lessons } from "@/data/lessons";

export default function LearnPage() {
  return (
    <main className="angon-editorial-page">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb items={[{ label: "শেখা" }]} />

        <div className="mt-14 max-w-4xl">
          <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Learning Archive
          </p>

          <h1 className="angon-bangla text-5xl leading-[1.3] md:text-8xl">
            শিখুন
          </h1>

          <p className="angon-serif mt-7 max-w-2xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            শুনে থেমে নয়—হাতে তুলে,
            অনুশীলন করে ঐতিহ্যকে বাঁচিয়ে রাখুন।
          </p>
        </div>

      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="mb-10">
            <p className="angon-typewriter mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Instruments
            </p>

            <h2 className="angon-bangla text-3xl md:text-4xl">
              বাদ্যযন্ত্র বেছে নিন
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {instruments.map((instrument) => (
              <InstrumentCard
                key={instrument.slug}
                instrument={instrument}
              />
            ))}
          </div>

        </div>
      </section>

      <section className="angon-container py-20 md:py-32">

        <div className="mb-10">
          <p className="angon-typewriter mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
            Lessons
          </p>

          <h2 className="angon-bangla text-3xl md:text-4xl">
            পাঠসমূহ
          </h2>
        </div>

        <div>
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>

      </section>

    </main>
  );
}
