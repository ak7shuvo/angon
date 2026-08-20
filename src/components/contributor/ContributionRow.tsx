import Link from "next/link";
import {
  typeLabels,
  type Contribution,
} from "@/data/contributor";
import StatusBadge from "./StatusBadge";

export default function ContributionRow({
  contribution,
}: {
  contribution: Contribution;
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-[var(--line)] py-6 md:flex-row md:items-center md:justify-between">

      <div>
        <p className="angon-typewriter text-[7px] uppercase tracking-[0.15em] text-[var(--earth)]">
          {typeLabels[contribution.type]}
        </p>

        <h3 className="angon-bangla mt-2 text-xl">
          {contribution.title}
        </h3>

        <p className="mt-2 text-xs text-[var(--ink-faded)]">
          শেষ পরিবর্তন · {contribution.updatedAt}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <StatusBadge status={contribution.status} />

        <Link
          href={`/contributor/write?id=${contribution.id}`}
          className="angon-typewriter text-[7px] uppercase tracking-[0.12em] text-[var(--earth)]"
        >
          খুলুন →
        </Link>
      </div>

    </div>
  );
}
