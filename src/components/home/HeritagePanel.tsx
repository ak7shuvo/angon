"use client";

import Link from "next/link";

import { homePanels } from "@/data/home";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";

/**
 * A statement panel rather than a card grid — the one place on the homepage
 * where the writing itself carries the section.
 */
export default function HeritagePanel() {
  const { lang, t } = useLanguage();
  const panel = homePanels.heritage;

  return (
    <section className="angon-band">
      <div className="angon-container angon-section-lg">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-16">
          <Reveal>
            <span className="angon-archive-label">{panel.label}</span>

            <h2 className="angon-h2 mt-4 max-w-[16ch]">
              {localizeText(lang, panel.title)}
            </h2>
          </Reveal>

          <Reveal delay={120} className="border-l border-[var(--line)] pl-7 md:pl-12">
            <p className="angon-serif text-2xl leading-[1.5] text-[var(--ink-soft)] md:text-3xl">
              {localizeText(lang, panel.lead)}
            </p>

            <p className="angon-body mt-8">{localizeText(lang, panel.body)}</p>

            <Link href="/heritage" className="angon-link mt-8">
              {t("common.knowTheHeritage")}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
