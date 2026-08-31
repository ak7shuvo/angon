"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

/**
 * Shown to English readers when a piece exists only in Bangla.
 *
 * Angon deliberately does not machine-translate cultural, literary or
 * narrative writing. Where no editorial translation exists the original Bangla
 * is shown unchanged, and this notice says so rather than leaving the reader
 * to assume the text was translated.
 */
export default function TranslationNotice({
  className,
}: {
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <aside className={cn("angon-notice", className)}>
      <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--earth)]">
        {t("translation.banglaOnlyLabel")}
      </p>

      <p className="mt-2">{t("translation.banglaOnlyNote")}</p>
    </aside>
  );
}
