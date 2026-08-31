"use client";

import Link from "next/link";

import { homePanels } from "@/data/home";
import { articles } from "@/data/editorial";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";
import HomeSection from "./HomeSection";

/**
 * Shows the real journal articles. The previous version listed three invented
 * headlines that linked to a route which did not exist.
 */
export default function JournalPanel() {
  const { lang } = useLanguage();
  const panel = homePanels.journal;
  const featured = articles.slice(0, 3);

  return (
    <HomeSection
      label={panel.label}
      title={panel.title}
      description={panel.description}
      href="/journal"
      tone="earth"
    >
      <div className="grid gap-px bg-white/15 md:grid-cols-3">
        {featured.map((article, index) => (
          <Reveal key={article.slug} delay={index * 70}>
            <Link
              href={`/journal/${article.slug}`}
              className="group flex h-full min-h-[260px] flex-col justify-between bg-[var(--earth-dark)] p-7 transition-colors duration-300 hover:bg-[var(--earth)] md:p-9"
            >
              <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.14em]">
                <span className="text-[var(--dust)]">
                  {localizeText(lang, article.category)}
                </span>

                <span className="text-[rgba(247,240,227,0.45)]">
                  {article.date}
                </span>
              </div>

              <div className="mt-10">
                <h3 className="angon-bangla text-2xl leading-[1.45] md:text-[1.7rem]">
                  {localizeText(lang, article.title)}
                </h3>

                <p className="mt-4 border-t border-white/15 pt-4 text-[0.9rem] leading-7 text-[rgba(247,240,227,0.62)]">
                  {localizeText(lang, article.excerpt)}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </HomeSection>
  );
}
