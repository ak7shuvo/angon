import Link from "next/link";
import type { Heritage } from "@/types/editorial";

export default function HeritageCard({
  item,
}: {
  item: Heritage;
}) {
  return (
    <Link
      href={`/heritage/${item.slug}`}
      className="group border border-[var(--line)] p-7 transition-all duration-500 hover:border-[var(--earth)] md:p-9"
    >
      <div className="flex items-center justify-between">
        <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
          {item.category}
        </span>

        <span className="angon-typewriter text-[8px] text-[var(--ink-faded)]">
          {item.region}
        </span>
      </div>

      <h3 className="angon-bangla mt-12 text-3xl">
        {item.title}
      </h3>

      <p className="angon-typewriter mt-2 text-[8px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
        {item.englishTitle}
      </p>

      <p className="mt-6 text-sm leading-7 text-[var(--ink-faded)]">
        {item.excerpt}
      </p>

      <span className="mt-7 inline-block text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
        ঐতিহ্যটি জানুন →
      </span>
    </Link>
  );
}
