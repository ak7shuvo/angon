import Link from "next/link";
import type { Artist } from "@/types/content";

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link
      href={`/music/artists/${artist.slug}`}
      className="group border border-[var(--line)] p-6 transition-all duration-500 hover:border-[var(--earth)] md:p-8"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)]">
          <span className="angon-bangla text-xl text-[var(--earth)]">
            {artist.name.charAt(0)}
          </span>
        </div>

        <span className="angon-typewriter text-[8px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
          {artist.region}
        </span>
      </div>

      <div className="mt-12">
        <h3 className="angon-bangla text-2xl">
          {artist.name}
        </h3>

        <p className="angon-typewriter mt-1 text-[8px] uppercase tracking-[0.12em] text-[var(--earth)]">
          {artist.englishName}
        </p>

        <p className="mt-5 text-sm leading-7 text-[var(--ink-faded)]">
          {artist.shortBio}
        </p>
      </div>

      <div className="mt-7 text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
        শিল্পীর পাতা →
      </div>
    </Link>
  );
}
