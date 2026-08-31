"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { hasEnglish, localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Place } from "@/types/editorial";
import Breadcrumb from "@/components/content/Breadcrumb";
import TranslationNotice from "@/components/content/TranslationNotice";

/** Place detail. `PlaceCard` linked here before the route existed. */
export default function PlaceDetail({
  place,
  related,
}: {
  place: Place;
  related: Place[];
}) {
  const { lang, t } = useLanguage();

  const name = localizeText(lang, place.name);
  const englishName = secondaryLabel(name, place.englishName);
  const untranslated = lang === "en" && !hasEnglish(place.description);

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "ভ্রমণ", en: "Tourism" }, href: "/tourism" },
            { label: name },
          ]}
        />

        <p>
          <span className="angon-archive-label">
            {localizeText(lang, place.type)}
          </span>
        </p>

        <h1 className="angon-page-title">{name}</h1>

        {englishName ? (
          <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {englishName}
          </p>
        ) : null}

        <p className="angon-page-lead">{localizeText(lang, place.excerpt)}</p>

        <div className="angon-meta">
          <span>{localizeText(lang, place.region)}</span>
          <span>{localizeText(lang, place.type)}</span>
        </div>
      </header>

      <div className="angon-band">
        <div className="angon-container angon-section">
          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
            <div>
              {untranslated ? <TranslationNotice className="mb-8" /> : null}

              <div
                className="angon-prose"
                lang={untranslated ? "bn" : undefined}
              >
                <p>{localizeText(lang, place.description)}</p>
              </div>
            </div>

            <aside className="border-l border-[var(--line)] pl-7 md:pl-10">
              <p className="angon-archive-label">{t("common.archiveNote")}</p>

              <dl className="mt-6 space-y-5 text-[0.95rem]">
                <div>
                  <dt className="angon-typewriter uppercase tracking-[0.13em] text-[var(--ink-muted)]">
                    {t("common.region")}
                  </dt>
                  <dd className="mt-1">{localizeText(lang, place.region)}</dd>
                </div>

                <div>
                  <dt className="angon-typewriter uppercase tracking-[0.13em] text-[var(--ink-muted)]">
                    {t("common.category")}
                  </dt>
                  <dd className="mt-1">{localizeText(lang, place.type)}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="angon-container angon-section">
          <h2 className="angon-h3">{t("common.viewAll")}</h2>

          <div className="angon-index mt-6">
            {related.map((entry, index) => (
              <Link
                key={entry.slug}
                href={`/tourism/${entry.slug}`}
                className="angon-index-row group"
              >
                <span className="angon-index-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="angon-index-title transition-transform duration-300 group-hover:translate-x-1">
                  {localizeText(lang, entry.name)}
                </span>

                <span className="angon-index-meta">
                  {localizeText(lang, entry.region)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
