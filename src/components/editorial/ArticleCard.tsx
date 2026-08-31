"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Article } from "@/types/editorial";

export default function ArticleCard({ article }: { article: Article }) {
  const { lang, t } = useLanguage();

  const title = localizeText(lang, article.title);
  const englishTitle =
    lang === "bn" ? secondaryLabel(title, article.englishTitle) : undefined;

  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group angon-card flex h-full flex-col"
    >
      <div className="angon-typewriter flex items-start justify-between gap-4 uppercase tracking-[0.13em]">
        <span className="text-[var(--earth)]">
          {localizeText(lang, article.category)}
        </span>

        <span className="text-[var(--ink-muted)]">{article.date}</span>
      </div>

      <h3 className="angon-card-title mt-5">{title}</h3>

      {englishTitle ? (
        <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          {englishTitle}
        </p>
      ) : null}

      <p className="angon-card-copy">{localizeText(lang, article.excerpt)}</p>

      <span className="angon-link mt-auto pt-6">{t("common.readMore")}</span>
    </Link>
  );
}
