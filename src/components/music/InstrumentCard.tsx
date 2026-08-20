import Link from "next/link";
import type { Instrument } from "@/types/content";

export default function InstrumentCard({
  instrument,
}: {
  instrument: Instrument;
}) {
  return (
    <Link
      href={`/music/instruments/${instrument.slug}`}
      className="group relative min-h-[310px] overflow-hidden border border-[var(--line)] bg-[var(--paper-dark)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth)] md:p-9"
    >
      <div className="absolute bottom-[-80px] right-[-60px] h-64 w-64 rounded-full border border-[var(--earth)] opacity-10 transition-transform duration-700 group-hover:scale-125" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex justify-between">
          <span className="angon-typewriter text-[8px] uppercase tracking-[0.15em] text-[var(--ink-faded)]">
            {instrument.category}
          </span>

          <span className="angon-typewriter text-[8px] uppercase tracking-[0.12em] text-[var(--earth)]">
            {instrument.englishName}
          </span>
        </div>

        <div>
          <h3 className="angon-bangla text-4xl">
            {instrument.name}
          </h3>

          <p className="mt-2 text-xs text-[var(--ink-faded)]">
            {instrument.origin}
          </p>

          <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--ink-faded)]">
            {instrument.description}
          </p>

          <span className="mt-6 inline-block text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
            জানুন →
          </span>
        </div>
      </div>
    </Link>
  );
}
