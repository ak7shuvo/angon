import {
  statusLabels,
  type ContributionStatus,
} from "@/data/contributor";

export default function StatusBadge({
  status,
}: {
  status: ContributionStatus;
}) {
  const classes: Record<ContributionStatus, string> = {
    draft:
      "border-[var(--line)] text-[var(--ink-faded)]",
    review:
      "border-[#a76b32]/50 text-[#8c5929]",
    changes:
      "border-[#9b4938]/50 text-[#8c493b]",
    published:
      "border-[#60714b]/50 text-[#586641]",
    rejected:
      "border-[#8d4038]/50 text-[#8d4038]",
  };

  return (
    <span
      className={`angon-typewriter inline-flex border px-2.5 py-1 text-[7px] uppercase tracking-[0.12em] ${classes[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
