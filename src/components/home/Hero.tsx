"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * The one orchestrated motion moment on the site: a single staggered entrance
 * on page load. Everything below the fold uses quieter scroll reveals.
 */
export default function Hero({ counts }: { counts: string[] }) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[var(--line)]">
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--earth)] opacity-[0.06] blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[var(--dust)] opacity-25 blur-3xl" />
      </div>

      <div className="angon-container relative flex min-h-[calc(100svh-var(--header-h))] flex-col justify-between py-6">
        {/* Masthead rule */}
        <div className="angon-fade angon-typewriter flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>{t("home.heroArchiveLine")}</span>
          <span>{t("home.heroYear")}</span>
        </div>

        <div className="grid items-end gap-12 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div className="angon-rise">
            <p className="mb-6 flex items-center gap-3 text-[0.95rem] text-[var(--earth)]">
              <span aria-hidden="true" className="h-px w-10 bg-[var(--earth)]" />
              {t("home.heroKicker")}
            </p>

            <h1 className="angon-display text-[var(--ink)]">
              {t("brand.name")}
            </h1>

            <p className="angon-serif mt-8 max-w-2xl text-2xl leading-tight text-[var(--ink-soft)] md:text-4xl">
              {t("home.heroLead")}
            </p>

            <div className="angon-actions-stack mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/explore" className="angon-button">
                {t("home.heroExplore")}
              </Link>

              <Link href="/about" className="angon-button-outline">
                {t("home.heroAbout")}
              </Link>
            </div>
          </div>

          <div
            className="angon-rise max-w-md justify-self-start md:justify-self-end"
            style={{ animationDelay: "160ms" }}
          >
            <div className="border-l border-[var(--earth)] pl-6 md:pl-8">
              <p className="angon-body text-[1.05rem]">{t("home.heroNote")}</p>
            </div>
          </div>
        </div>

        {/* Archive counts — real figures from the collection */}
        <div className="angon-fade angon-typewriter flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[var(--line)] pt-4 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {counts.map((count) => (
            <span key={count}>{count}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
