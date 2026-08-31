"use client";

import Link from "next/link";

import { typeLabels, type Contribution } from "@/data/contributor";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import StatusBadge from "./StatusBadge";

export default function ContributionRow({
  contribution,
}: {
  contribution: Contribution;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-4 border-b border-[var(--line)] py-6 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--earth)]">
          {typeLabels[contribution.type]}
        </p>

        <h3 className="angon-bangla mt-2 text-xl">{contribution.title}</h3>

        <p className="mt-1.5 text-[0.9rem] text-[var(--ink-muted)]">
          {t("account.lastEdited")} · {contribution.updatedAt}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <StatusBadge status={contribution.status} />

        <Link
          href={`/contributor/write?id=${contribution.id}`}
          className="angon-link"
        >
          {t("account.open")}
        </Link>
      </div>
    </div>
  );
}
