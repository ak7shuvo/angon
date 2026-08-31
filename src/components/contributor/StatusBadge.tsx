"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { ContributionStatus } from "@/data/contributor";

const statusStyles: Record<ContributionStatus, string> = {
  draft: "border-[var(--line-strong)] text-[var(--ink-faded)]",
  review: "border-[var(--warn)]/50 text-[var(--warn)]",
  changes: "border-[var(--danger)]/50 text-[var(--danger)]",
  published: "border-[var(--ok)]/50 text-[var(--ok)]",
  rejected: "border-[var(--danger)]/50 text-[var(--danger)]",
};

export default function StatusBadge({
  status,
}: {
  status: ContributionStatus;
}) {
  const { pick } = useLanguage();

  const labels: Record<ContributionStatus, string> = {
    draft: pick("খসড়া", "Draft"),
    review: pick("পর্যালোচনায়", "Under review"),
    changes: pick("সংশোধন প্রয়োজন", "Changes requested"),
    published: pick("প্রকাশিত", "Published"),
    rejected: pick("গৃহীত হয় নাই", "Not accepted"),
  };

  return (
    <span
      className={`angon-typewriter inline-flex border px-2.5 py-1 uppercase tracking-[0.12em] ${statusStyles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
