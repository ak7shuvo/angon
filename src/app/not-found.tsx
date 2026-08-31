"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="angon-container flex min-h-[60vh] flex-col justify-center py-[var(--section-y-lg)]">
      <div className="max-w-2xl">
        <span className="angon-archive-label">{t("errors.notFoundLabel")}</span>

        <h1 className="angon-h1 mt-5">{t("errors.notFoundTitle")}</h1>

        <p className="angon-body mt-6">{t("errors.notFoundBody")}</p>

        <div className="angon-actions-stack mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="angon-button">
            {t("errors.goHome")}
          </Link>

          <Link href="/explore" className="angon-button-outline">
            {t("explore.title")}
          </Link>
        </div>

        <p className="angon-typewriter mt-14 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          404 · {t("brand.name")}
        </p>
      </div>
    </main>
  );
}
