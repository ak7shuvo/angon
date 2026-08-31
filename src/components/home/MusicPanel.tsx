"use client";

import Link from "next/link";

import { homePanels, musicTraditions } from "@/data/home";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";
import HomeSection from "./HomeSection";

export default function MusicPanel() {
  const { lang } = useLanguage();
  const panel = homePanels.music;

  return (
    <HomeSection
      label={panel.label}
      title={panel.title}
      description={panel.description}
      href="/music"
      tone="band"
    >
      <div className="angon-grid angon-grid-3">
        {musicTraditions.map((tradition, index) => (
          <Reveal key={tradition.name.bn} delay={index * 70}>
            <Link
              href="/music"
              className="group flex h-full min-h-[260px] flex-col justify-end bg-[var(--paper)] p-7 transition-colors duration-300 hover:bg-[var(--paper-light)] md:p-9"
            >
              <p className="mb-2 text-[0.9rem] text-[var(--earth)]">
                {localizeText(lang, tradition.region)}
              </p>

              <h3 className="angon-bangla text-4xl">
                {localizeText(lang, tradition.name)}
              </h3>

              <p className="angon-card-copy">
                {localizeText(lang, tradition.description)}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </HomeSection>
  );
}
