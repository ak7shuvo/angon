"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { hasEnglish, localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Heritage } from "@/types/editorial";
import Breadcrumb from "@/components/content/Breadcrumb";
import TranslationNotice from "@/components/content/TranslationNotice";

export default function HeritageDetailContent({ item }: { item: Heritage }) {
  const { lang, t, pick } = useLanguage();

  const title = localizeText(lang, item.title);
  const englishTitle = secondaryLabel(title, item.englishTitle);
  const untranslated = lang === "en" && !hasEnglish(item.description);

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            {
              label: { bn: "জীবন্ত ঐতিহ্য", en: "Living heritage" },
              href: "/heritage",
            },
            { label: title },
          ]}
        />

        <p>
          <span className="angon-archive-label">
            {localizeText(lang, item.category)}
          </span>
        </p>

        <h1 className="angon-page-title">{title}</h1>

        {englishTitle ? (
          <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {englishTitle}
          </p>
        ) : null}

        <p className="angon-page-lead">{localizeText(lang, item.excerpt)}</p>

        <div className="angon-meta">
          <span>{localizeText(lang, item.region)}</span>
          <span>{localizeText(lang, item.category)}</span>
        </div>
      </header>

      <div className="angon-band">
        <div className="angon-container angon-section">
          {untranslated ? (
            <TranslationNotice className="mb-8 max-w-[68ch]" />
          ) : null}

          <div className="angon-prose" lang={untranslated ? "bn" : undefined}>
            <p>{localizeText(lang, item.description)}</p>

            <blockquote>
              {pick(
                "ঐতিহ্য তখনই জীবন্ত, যখন মানুষ তাকে ব্যবহার করে, শেখে এবং পরের প্রজন্মের কাছে পৌঁছে দেয়।",
                "Heritage stays alive when people use it, learn it, and pass it on to the next generation.",
              )}
            </blockquote>
          </div>

          <p className="angon-typewriter mt-10 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {t("common.archiveNote")}
          </p>
        </div>
      </div>
    </main>
  );
}
