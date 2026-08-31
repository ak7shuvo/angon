"use client";

import { useEffect } from "react";
import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error("[Angon]", error);
  }, [error]);

  return (
    <main className="angon-container flex min-h-[60vh] flex-col justify-center py-[var(--section-y-lg)]">
      <div className="max-w-2xl">
        <span className="angon-archive-label">{t("errors.errorLabel")}</span>

        <h1 className="angon-h1 mt-5">{t("errors.errorTitle")}</h1>

        <p className="angon-body mt-6">{t("errors.errorBody")}</p>

        <div className="angon-actions-stack mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="angon-button">
            {t("errors.retry")}
          </button>

          <Link href="/" className="angon-button-outline">
            {t("errors.goHome")}
          </Link>
        </div>

        {error.digest ? (
          <p className="angon-typewriter mt-10 uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {t("errors.reference")} · {error.digest}
          </p>
        ) : null}
      </div>
    </main>
  );
}
