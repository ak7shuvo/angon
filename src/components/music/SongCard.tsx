import Link from "next/link";
import type { Song } from "@/types/content";

export default function SongCard({ song }: { song: Song }) {
  return (
    <Link
      href={`/music/lyrics/${song.slug}`}
      className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden border border-[var(--line)] bg-[var(--paper)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth)] md:p-9"
    >
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--earth)] opacity-[0.06] transition-transform duration-700 group-hover:scale-150" />

      <div className="relative flex items-start justify-between">
        <span className="angon-typewriter text-[8px] uppercase tracking-[0.15em] text-[var(--ink-faded)]">
          {song.tradition}
        </span>

        <span className="angon-typewriter text-[8px] text-[var(--ink-faded)]">
          {song.region}
        </span>
      </div>

      <div className="relative">
        <p className="mb-3 text-xs text-[var(--earth)]">
          {song.artist ?? "Traditional"}
        </p>

        <h3 className="angon-bangla text-3xl leading-[1.4]">
          {song.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[var(--ink-faded)]">
          {song.description}
        </p>

        <div className="mt-6 flex items-center gap-3 text-[var(--earth)]">
          <span className="text-sm">গানের কথা</span>
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
