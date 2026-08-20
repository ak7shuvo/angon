import Breadcrumb from "@/components/content/Breadcrumb";
import ArtistCard from "@/components/music/ArtistCard";
import InstrumentCard from "@/components/music/InstrumentCard";
import SongCard from "@/components/music/SongCard";
import { artists, instruments, songs } from "@/data/music";

export default function MusicPage() {
  return (
    <>
      <main className="angon-editorial-page">

        <section className="angon-container py-16 md:py-24">
          <Breadcrumb items={[{ label: "সংগীত" }]} />

          <div className="mt-14 max-w-4xl">
            <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
              The Musical Archive
            </p>

            <h1 className="angon-bangla text-5xl leading-[1.3] tracking-[-0.03em] md:text-8xl">
              বাংলার গান
            </h1>

            <p className="angon-serif mt-7 max-w-2xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
              সুরের ভিতর দিয়ে মানুষের জীবন,
              মাটি ও স্মৃতিকে আবিষ্কার করুন।
            </p>
          </div>
        </section>

        <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
          <div className="angon-container py-20 md:py-28">

            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="angon-typewriter mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
                  Lyrics
                </p>

                <h2 className="angon-bangla text-3xl md:text-4xl">
                  গানের কথা
                </h2>
              </div>

              <span className="angon-typewriter text-[8px] text-[var(--ink-faded)]">
                {songs.length} ARCHIVED
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {songs.map((song) => (
                <SongCard key={song.slug} song={song} />
              ))}
            </div>

          </div>
        </section>

        <section className="angon-container py-20 md:py-32">

          <div className="mb-10">
            <p className="angon-typewriter mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              People
            </p>

            <h2 className="angon-bangla text-3xl md:text-4xl">
              শিল্পী ও সাধক
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {artists.map((artist) => (
              <ArtistCard key={artist.slug} artist={artist} />
            ))}
          </div>

        </section>

        <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
          <div className="angon-container py-20 md:py-32">

            <div className="mb-10">
              <p className="angon-typewriter mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
                Instruments
              </p>

              <h2 className="angon-bangla text-3xl md:text-4xl">
                বাদ্যযন্ত্র
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {instruments.map((instrument) => (
                <InstrumentCard
                  key={instrument.slug}
                  instrument={instrument}
                />
              ))}
            </div>

          </div>
        </section>

      </main>
    </>
  );
}
