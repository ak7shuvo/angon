import { notFound } from "next/navigation";
import Breadcrumb from "@/components/content/Breadcrumb";
import { songs } from "@/data/music";

export function generateStaticParams() {
  return songs.map((song) => ({
    slug: song.slug,
  }));
}

export default async function SongPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const song = songs.find((item) => item.slug === slug);

  if (!song) {
    notFound();
  }

  return (
    <main className="angon-detail">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb
          items={[
            { label: "সংগীত", href: "/music" },
            { label: "গানের কথা" },
            { label: song.title },
          ]}
        />

        <div className="mt-16 grid gap-16 md:grid-cols-[0.8fr_1.2fr]">

          <div>
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              {song.tradition}
            </p>

            <h1 className="angon-bangla mt-5 text-5xl leading-[1.35] md:text-7xl">
              {song.title}
            </h1>

            <p className="angon-typewriter mt-4 text-[10px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
              {song.englishTitle}
            </p>

            <div className="mt-10 angon-rule" />

            <dl className="mt-7 space-y-5 text-sm">
              <div>
                <dt className="text-[var(--ink-faded)]">শিল্পী</dt>
                <dd className="mt-1 text-[var(--ink)]">
                  {song.artist ?? "অজানা"}
                </dd>
              </div>

              <div>
                <dt className="text-[var(--ink-faded)]">অঞ্চল</dt>
                <dd className="mt-1 text-[var(--ink)]">
                  {song.region}
                </dd>
              </div>
            </dl>
          </div>

          <article className="border-l border-[var(--line)] pl-7 md:pl-14">
            <p className="angon-serif text-2xl leading-[2] text-[var(--ink-soft)] md:text-3xl">
              {song.excerpt}
            </p>

            <div className="my-12 angon-rule" />

            <p className="text-base leading-9 text-[var(--ink-faded)]">
              {song.description}
            </p>

            <div className="mt-14 border border-[var(--line)] bg-[var(--paper-dark)] p-7">
              <p className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
                Archive Note
              </p>

              <p className="mt-4 text-sm leading-7 text-[var(--ink-faded)]">
                পূর্ণ lyrics, source, recording, performer এবং
                সাংস্কৃতিক context পরবর্তী content archive
                layer-এ যুক্ত করা যাবে।
              </p>
            </div>
          </article>

        </div>

      </section>

    </main>
  );
}
