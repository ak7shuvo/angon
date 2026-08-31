"use client";

import Link from "next/link";

import { homePanels } from "@/data/home";
import { instruments } from "@/data/music";
import { lessons } from "@/data/lessons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";
import HomeSection from "./HomeSection";

/** Driven by the real instrument and lesson data rather than a fixed list. */
export default function LearningPanel() {
  const { lang, t } = useLanguage();
  const panel = homePanels.learning;

  return (
    <HomeSection
      label={panel.label}
      title={panel.title}
      description={panel.description}
      href="/learn"
    >
      <div className="angon-grid angon-grid-2">
        {instruments.map((instrument, index) => {
          const name = localizeText(lang, instrument.name);
          const count = lessons.filter(
            (lesson) => lesson.instrumentSlug === instrument.slug,
          ).length;

          return (
            <Reveal key={instrument.slug} delay={index * 70}>
              <Link
                href={`/music/instruments/${instrument.slug}`}
                className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden bg-[var(--paper)] p-7 transition-colors duration-300 hover:bg-[var(--paper-light)] md:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-4 font-[family-name:var(--font-bangla)] text-[7rem] leading-none text-[var(--earth)] opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.12]"
                >
                  {name.charAt(0)}
                </span>

                <span className="angon-typewriter relative uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {count} {t("counts.lessons")}
                </span>

                <div className="relative">
                  <p className="mb-2 text-[0.9rem] text-[var(--earth)]">
                    {localizeText(lang, instrument.category)}
                  </p>

                  <h3 className="angon-bangla text-4xl md:text-5xl">{name}</h3>

                  <span className="angon-link mt-5">{t("common.learnMore")}</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </HomeSection>
  );
}
