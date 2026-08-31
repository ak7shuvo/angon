"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import type { LocalizedText } from "@/types/content";
import Breadcrumb, { type BreadcrumbItem } from "@/components/content/Breadcrumb";

type PageHeaderProps = {
  breadcrumb?: BreadcrumbItem[];
  /** Short archival label; encodes what kind of collection this is. */
  label?: string;
  title: LocalizedText;
  lead?: LocalizedText;
  /** Short factual counts, e.g. "3 songs". */
  meta?: string[];
};

/**
 * The single page-opening pattern used across every section of Angon.
 * Having one component here is what keeps heading sizes, spacing and
 * breadcrumb placement identical from page to page.
 */
export default function PageHeader({
  breadcrumb,
  label,
  title,
  lead,
  meta,
}: PageHeaderProps) {
  const { lang } = useLanguage();

  return (
    <header className="angon-container angon-page-head">
      {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}

      {label ? (
        <p>
          <span className="angon-archive-label">{label}</span>
        </p>
      ) : null}

      <h1 className="angon-page-title">{localizeText(lang, title)}</h1>

      {lead ? (
        <p className="angon-page-lead">{localizeText(lang, lead)}</p>
      ) : null}

      {meta?.length ? (
        <div className="angon-meta">
          {meta.map((entry) => (
            <span key={entry}>{entry}</span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
