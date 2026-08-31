"use client";

import { useLanguage, type TranslationKey } from "@/lib/i18n/LanguageProvider";

/** Factual counts drawn from the archive, shown under a page header. */
export default function ArchiveCounts({
  counts,
}: {
  counts: Array<{ value: number; key: TranslationKey }>;
}) {
  const { t } = useLanguage();

  return (
    <div className="angon-meta">
      {counts.map((count) => (
        <span key={count.key}>
          {count.value} {t(count.key)}
        </span>
      ))}
    </div>
  );
}
