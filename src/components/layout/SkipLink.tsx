"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

/** First focusable element on the page, for keyboard and screen reader users. */
export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a href="#angon-main" className="angon-skip-link">
      {t("brand.skipToContent")}
    </a>
  );
}
