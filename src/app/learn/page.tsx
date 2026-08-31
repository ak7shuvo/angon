import type { Metadata } from "next";

import { instruments } from "@/data/music";
import { lessons } from "@/data/lessons";
import InstrumentCard from "@/components/music/InstrumentCard";
import LessonCard from "@/components/learning/LessonCard";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";
import ArchiveCounts from "@/components/content/ArchiveCounts";

export const metadata: Metadata = {
  title: "শেখা",
  description:
    "দোতারা, তবলা ও বাংলার ঐতিহ্যবাহী বাদ্যযন্ত্র শেখার পাঠ ও উপকরণ।",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "শেখা", en: "Learn" } }]}
        label="Learning archive"
        title={{ bn: "শিখুন", en: "Learn" }}
        lead={{
          bn: "শুনে থেমে নয়—হাতে তুলে, অনুশীলন করে ঐতিহ্যকে বাঁচিয়ে রাখুন।",
          en: "Not by listening alone — keep the tradition alive by picking it up and practising.",
        }}
      />

      <div className="angon-container pb-[var(--block-y)]">
        <ArchiveCounts
          counts={[
            { value: instruments.length, key: "counts.instruments" },
            { value: lessons.length, key: "counts.lessons" },
          ]}
        />
      </div>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="Instruments"
            title={{ bn: "বাদ্যযন্ত্র বেছে নিন", en: "Choose an instrument" }}
          />

          <div className="angon-grid-loose mt-10 md:grid-cols-2">
            {instruments.map((instrument, index) => (
              <Reveal key={instrument.slug} delay={index * 70}>
                <InstrumentCard instrument={instrument} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="angon-container angon-section">
        <SectionIntro
          label="Lessons"
          title={{ bn: "পাঠসমূহ", en: "The lessons" }}
        />

        <div className="mt-10 border-t border-[var(--line)]">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>
    </main>
  );
}
