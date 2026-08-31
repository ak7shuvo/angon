"use client";

import Link from "next/link";
import { Fragment } from "react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import type { LocalizedText } from "@/types/content";

export type BreadcrumbItem = {
  /** A bilingual pair, or a plain string when the label is a proper noun. */
  label: LocalizedText | string;
  href?: string;
};

function resolve(
  label: LocalizedText | string,
  lang: "bn" | "en",
): string {
  return typeof label === "string" ? label : localizeText(lang, label);
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const { lang, t } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="angon-breadcrumb">
      <Link href="/">{t("brand.name")}</Link>

      {items.map((item, index) => {
        const label = resolve(item.label, lang);
        const isLast = index === items.length - 1;

        return (
          <Fragment key={`${label}-${index}`}>
            <span aria-hidden="true" className="text-[var(--earth)]">
              /
            </span>

            {item.href && !isLast ? (
              <Link href={item.href}>{label}</Link>
            ) : (
              <span
                className="angon-breadcrumb-current"
                aria-current={isLast ? "page" : undefined}
              >
                {label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
