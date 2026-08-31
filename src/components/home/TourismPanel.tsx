"use client";

import Link from "next/link";

import { homePanels } from "@/data/home";
import { places } from "@/data/editorial";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";
import HomeSection from "./HomeSection";

/** Driven by the real place records so every card links to a live page. */
export default function TourismPanel() {
  const { lang, t } = useLanguage();
  const panel = homePanels.tourism;

  return (
    <HomeSection
      label={panel.label}
      title={panel.title}
      description={panel.description}
      href="/tourism"
    >
      <div className="angon-grid angon-grid-3">
        {places.map((place, index) => (
          <Reveal key={place.slug} delay={index * 70}>
            <Link
              href={`/tourism/${place.slug}`}
              className="group flex h-full min-h-[280px] flex-col justify-between bg-[var(--paper)] p-7 transition-colors duration-300 hover:bg-[var(--paper-light)] md:p-9"
            >
              <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <span className="text-[var(--earth)]">
                  {localizeText(lang, place.type)}
                </span>

                <span>{localizeText(lang, place.region)}</span>
              </div>

              <div className="mt-10">
                <h3 className="angon-bangla text-4xl">
                  {localizeText(lang, place.name)}
                </h3>

                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-12 bg-[var(--earth)] transition-all duration-500 group-hover:w-24"
                />

                <p className="angon-card-copy">
                  {localizeText(lang, place.excerpt)}
                </p>

                <span className="angon-link mt-5">
                  {t("common.knowThePlace")}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </HomeSection>
  );
}
