import { notFound } from "next/navigation";
import Breadcrumb from "@/components/content/Breadcrumb";
import SongCard from "@/components/music/SongCard";
import { artists, songs } from "@/data/music";

export function generateStaticParams() {
  return artists.map((artist) => ({
    slug: artist.slug,
  }));
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = artists.find((item) => item.slug === slug);

  if (!artist) {
    notFound();
  }

  const artistSongs = songs.filter(
    (song) => song.artist === artist.name,
  );

  return (
    <main className="angon-detail">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb
          items={[
            { label: "সংগীত", href: "/music" },
            { label: "শিল্পী" },
            { label: artist.name },
          ]}
        />

        <div className="mt-16 grid gap-12 md:grid-cols-[260px_1fr] md:items-start">

          <div className="flex h-52 w-52 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)] md:h-60 md:w-60">
            <span className="angon-bangla text-8xl text-[var(--earth)]">
              {artist.name.charAt(0)}
            </span>
          </div>

          <div className="max-w-4xl">
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              {artist.tradition}
            </p>

            <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
              {artist.name}
            </h1>

            <p className="angon-typewriter mt-3 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
              {artist.englishName}
            </p>

            <p className="angon-serif mt-8 max-w-3xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
              {artist.shortBio}
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-[var(--ink-faded)]">
              <span>অঞ্চল: {artist.region}</span>
              <span>ধারা: {artist.tradition}</span>
            </div>
          </div>

        </div>

      </section>

      {artistSongs.length > 0 ? (
        <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
          <div className="angon-container py-20 md:py-28">

            <p className="angon-typewriter mb-4 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Archive
            </p>

            <h2 className="angon-bangla mb-10 text-3xl md:text-4xl">
              এই শিল্পীর গান
            </h2>

            <div className="grid gap-3 md:grid-cols-3">
              {artistSongs.map((song) => (
                <SongCard key={song.slug} song={song} />
              ))}
            </div>

          </div>
        </section>
      ) : null}

    </main>
  );
}
