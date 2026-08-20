import Link from "next/link";
import type { Place } from "@/types/editorial";

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <Link
      href={`/tourism/${place.slug}`}
      className="group relative min-h-[360px] overflow-hidden border border-[var(--line)] p-7 md:p-9"
    >
      <div className="absolute inset-0 bg-[var(--earth)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.05]" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex justify-between">
          <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
            {place.type}
          </span>

          <span className="angon-typewriter text-[8px] text-[var(--ink-faded)]">
            {place.region}
          </span>
        </div>

        <div>
          <h3 className="angon-bangla text-4xl">
            {place.name}
          </h3>

          <p className="angon-typewriter mt-2 text-[8px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
            {place.englishName}
          </p>

          <p className="mt-6 text-sm leading-7 text-[var(--ink-faded)]">
            {place.excerpt}
          </p>

          <span className="mt-7 inline-block text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
            জায়গাটি জানুন →
          </span>
        </div>
      </div>
    </Link>
  );
}
