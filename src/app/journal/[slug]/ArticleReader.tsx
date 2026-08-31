"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  hasEnglishParagraphs,
  localizeParagraphs,
  localizeText,
  secondaryLabel,
} from "@/lib/i18n/localize";
import type { Article } from "@/types/editorial";
import Breadcrumb from "@/components/content/Breadcrumb";
import TranslationNotice from "@/components/content/TranslationNotice";

/**
 * The article reader. Journal pieces previously linked to `/stories/[slug]`,
 * a route that did not exist, so none of them was reachable.
 */
export default function ArticleReader({
  article,
  related,
}: {
  article: Article;
  related: Article[];
}) {
  const { lang, t } = useLanguage();

  const title = localizeText(lang, article.title);
  const body = localizeParagraphs(lang, article.body);
  const englishTitle = secondaryLabel(title, article.englishTitle);

  // The body is only available in Bangla unless an editor has translated it.
  const untranslated = lang === "en" && !hasEnglishParagraphs(article.body);

  return (
    <main className="angon-detail">
      <article>
        <header className="angon-container angon-page-head">
          <Breadcrumb
            items={[
              { label: { bn: "জার্নাল", en: "Journal" }, href: "/journal" },
              { label: title },
            ]}
          />

          <p>
            <span className="angon-archive-label">
              {localizeText(lang, article.category)}
            </span>
          </p>

          <h1 className="angon-page-title">{title}</h1>

          {englishTitle ? (
            <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {englishTitle}
            </p>
          ) : null}

          <p className="angon-page-lead">
            {localizeText(lang, article.excerpt)}
          </p>

          <div className="angon-meta">
            <span>{article.date}</span>
            {article.region ? (
              <span>{localizeText(lang, article.region)}</span>
            ) : null}
          </div>
        </header>

        <div className="angon-band">
          <div className="angon-container angon-section">
            {untranslated ? (
              <TranslationNotice className="mb-10 max-w-[68ch]" />
            ) : null}

            <div className="angon-prose" lang={untranslated ? "bn" : undefined}>
              {body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="angon-container angon-section">
          <h2 className="angon-h3">{t("errors.viewJournal")}</h2>

          <div className="angon-index mt-6">
            {related.map((entry, index) => (
              <Link
                key={entry.slug}
                href={`/journal/${entry.slug}`}
                className="angon-index-row group"
              >
                <span className="angon-index-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="angon-index-title transition-transform duration-300 group-hover:translate-x-1">
                  {localizeText(lang, entry.title)}
                </span>

                <span className="angon-index-meta">{entry.date}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
