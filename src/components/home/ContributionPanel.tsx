"use client";

import Link from "next/link";

import { homePanels } from "@/data/home";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";

export default function ContributionPanel() {
  const { lang, t } = useLanguage();
  const panel = homePanels.contribution;

  return (
    <section>
      <div className="angon-container angon-section-lg">
        <Reveal className="border-y border-[var(--line)] py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl">
              <span className="angon-archive-label">{panel.label}</span>

              <h2 className="angon-h2 mt-4">
                {localizeText(lang, panel.title)}
              </h2>

              <p className="angon-body mt-6">
                {localizeText(lang, panel.description)}
              </p>
            </div>

            <div className="angon-actions-stack flex flex-col gap-3 sm:flex-row">
              <Link href="/contribution" className="angon-button">
                {t("nav.contribution")}
              </Link>

              <Link href="/register" className="angon-button-outline">
                {t("auth.submitRegister")}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
