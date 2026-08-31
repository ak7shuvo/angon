"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Heritage } from "@/types/editorial";

export default function HeritageCard({ item }: { item: Heritage }) {
  const { lang, t } = useLanguage();

  const title = localizeText(lang, item.title);
  const englishTitle =
    lang === "bn" ? secondaryLabel(title, item.englishTitle) : undefined;

  return (
    <Link
      href={`/heritage/${item.slug}`}
      className="group angon-card flex h-full flex-col"
    >
      <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.13em]">
        <span className="text-[var(--earth)]">
          {localizeText(lang, item.category)}
        </span>

        <span className="text-[var(--ink-muted)]">
          {localizeText(lang, item.region)}
        </span>
      </div>

      <h3 className="angon-card-title mt-5">{title}</h3>

      {englishTitle ? (
        <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          {englishTitle}
        </p>
      ) : null}

      <p className="angon-card-copy">{localizeText(lang, item.excerpt)}</p>

      <span className="angon-link mt-auto pt-6">
        {t("common.knowTheHeritage")}
      </span>
    </Link>
  );
}
