import SongCard from "@/components/music/SongCard";
import Breadcrumb from "@/components/content/Breadcrumb";
import { songs } from "@/data/music";

export default function LyricsPage() {
  return (
    <main className="angon-editorial-page" className="angon-container py-16 md:py-24">

      <Breadcrumb
        items={[
          { label: "সংগীত", href: "/music" },
          { label: "গানের কথা" },
        ]}
      />

      <div className="mt-14">
        <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
          Lyrics Archive
        </p>

        <h1 className="angon-bangla text-5xl md:text-7xl">
          গানের কথা
        </h1>
      </div>

      <div className="mt-14 grid gap-3 md:grid-cols-3">
        {songs.map((song) => (
          <SongCard key={song.slug} song={song} />
        ))}
      </div>

    </main>
  );
}
