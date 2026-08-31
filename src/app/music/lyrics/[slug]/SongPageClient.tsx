"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { hasEnglish, localizeText, secondaryLabel } from "@/lib/i18n/localize";
import type { Song } from "@/types/content";
import Breadcrumb from "@/components/content/Breadcrumb";
import TranslationNotice from "@/components/content/TranslationNotice";

export default function SongPageClient({ song }: { song: Song }) {
  const { lang, t, pick } = useLanguage();

  const title = localizeText(lang, song.title);
  const englishTitle = secondaryLabel(title, song.englishTitle);

  // Lyric excerpts are literary text; if no editorial translation exists the
  // Bangla is shown as written.
  const untranslated = lang === "en" && !hasEnglish(song.excerpt);

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
            {
              label: { bn: "গানের কথা", en: "Lyrics" },
              href: "/music/lyrics",
            },
            { label: title },
          ]}
        />

        <p>
          <span className="angon-archive-label">
            {localizeText(lang, song.tradition)}
          </span>
        </p>

        <h1 className="angon-page-title">{title}</h1>

        {englishTitle ? (
          <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {englishTitle}
          </p>
        ) : null}
      </header>

      <div className="angon-band">
        <div className="angon-container angon-section">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <aside>
              <dl className="space-y-6 text-[0.95rem]">
                <div>
                  <dt className="angon-label">{t("common.artist")}</dt>
                  <dd className="mt-2 text-lg">
                    {song.artist ?? t("common.unknown")}
                  </dd>
                </div>

                <div>
                  <dt className="angon-label">{t("common.region")}</dt>
                  <dd className="mt-2 text-lg">
                    {localizeText(lang, song.region)}
                  </dd>
                </div>

                <div>
                  <dt className="angon-label">{t("common.category")}</dt>
                  <dd className="mt-2 text-lg">
                    {localizeText(lang, song.tradition)}
                  </dd>
                </div>
              </dl>
            </aside>

            <article className="border-l border-[var(--line)] pl-7 md:pl-12">
              {untranslated ? <TranslationNotice className="mb-8" /> : null}

              <p
                className="angon-serif text-2xl leading-[1.9] text-[var(--ink-soft)] md:text-3xl"
                lang={untranslated ? "bn" : undefined}
              >
                {localizeText(lang, song.excerpt)}
              </p>

              <hr className="angon-rule my-10" />

              <p className="angon-body">
                {localizeText(lang, song.description)}
              </p>

              <div className="angon-notice mt-12">
                <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--earth)]">
                  {t("common.archiveNote")}
                </p>

                <p className="mt-2">
                  {pick(
                    "পূর্ণ গানের কথা, উৎস, রেকর্ডিং, শিল্পী ও সাংস্কৃতিক প্রেক্ষাপট পরবর্তী পর্যায়ে যুক্ত করা হইবে।",
                    "The full lyrics, source, recording, performer and cultural context will be added at a later stage.",
                  )}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
