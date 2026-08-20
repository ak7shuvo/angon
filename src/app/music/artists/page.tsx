import ArtistCard from "@/components/music/ArtistCard";
import Breadcrumb from "@/components/content/Breadcrumb";
import { artists } from "@/data/music";

export default function ArtistsPage() {
  return (
    <main className="angon-editorial-page" className="angon-container py-16 md:py-24">

      <Breadcrumb
        items={[
          { label: "সংগীত", href: "/music" },
          { label: "শিল্পী" },
        ]}
      />

      <div className="mt-14">
        <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
          People of Music
        </p>

        <h1 className="angon-bangla text-5xl md:text-7xl">
          শিল্পী
        </h1>
      </div>

      <div className="mt-14 grid gap-3 md:grid-cols-3">
        {artists.map((artist) => (
          <ArtistCard key={artist.slug} artist={artist} />
        ))}
      </div>

    </main>
  );
}
