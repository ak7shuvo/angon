"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * Loading state that mirrors the real page shell — a heading block, a lead
 * line and a card grid — so the layout does not jump when content arrives.
 */
export default function PageSkeleton() {
  const { t } = useLanguage();

  return (
    <main
      className="angon-page"
      aria-busy="true"
      aria-live="polite"
      aria-label={t("common.loading")}
    >
      <div className="angon-container angon-page-head">
        <div className="motion-safe:animate-pulse">
          <div className="h-3 w-32 bg-[var(--line)]" />
          <div className="mt-6 h-12 w-full max-w-lg bg-[var(--line)]" />
          <div className="mt-4 h-5 w-full max-w-md bg-[var(--line)]" />
        </div>
      </div>

      <div className="angon-container pb-[var(--section-y-lg)]">
        <div className="angon-grid angon-grid-3 motion-safe:animate-pulse">
          {[0, 1, 2].map((index) => (
            <div key={index} className="min-h-[220px] bg-[var(--paper)] p-7">
              <div className="h-3 w-20 bg-[var(--line)]" />
              <div className="mt-12 h-7 w-3/4 bg-[var(--line)]" />
              <div className="mt-4 h-4 w-full bg-[var(--line)]" />
              <div className="mt-2 h-4 w-2/3 bg-[var(--line)]" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">{t("common.loading")}</span>
    </main>
  );
}
