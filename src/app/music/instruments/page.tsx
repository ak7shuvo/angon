import type { Metadata } from "next";

import { instruments } from "@/data/music";
import InstrumentCard from "@/components/music/InstrumentCard";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "বাদ্যযন্ত্র",
  description: "দোতারা, তবলা ও বাংলার ঐতিহ্যবাহী বাদ্যযন্ত্রের পরিচিতি।",
  alternates: { canonical: "/music/instruments" },
};

export default function InstrumentsPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[
          { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
          { label: { bn: "বাদ্যযন্ত্র", en: "Instruments" } },
        ]}
        label="Instrument archive"
        title={{ bn: "বাদ্যযন্ত্র", en: "Instruments" }}
        lead={{
          bn: "একটি বাদ্যযন্ত্রের শরীরে তার অঞ্চলের ইতিহাসও লেগে থাকে—কোন কাঠ দিয়ে বানানো হয়, কে বানায়, কীভাবে বাজানো হয়, আর কোন উৎসব বা গানের সঙ্গে তার সখ্য।",
          en: "The history of a region clings to the body of its instruments — which wood it is made from, who makes it, how it is played, and which festivals and songs it keeps company with.",
        }}
      />

      <section className="angon-container pb-[var(--section-y-lg)]">
        <div className="angon-grid-loose md:grid-cols-2">
          {instruments.map((instrument, index) => (
            <Reveal key={instrument.slug} delay={index * 70}>
              <InstrumentCard instrument={instrument} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
