import type { Metadata } from "next";

import { songs } from "@/data/music";
import SongCard from "@/components/music/SongCard";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "গানের কথা",
  description: "বাংলার লোকগান ও তাহাদের কথার সংগ্রহ।",
  alternates: { canonical: "/music/lyrics" },
};

export default function LyricsPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[
          { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
          { label: { bn: "গানের কথা", en: "Lyrics" } },
        ]}
        label="Lyrics archive"
        title={{ bn: "গানের কথা", en: "The lyrics" }}
        lead={{
          bn: "গান কখনও কেবল শোনার জিনিস নয়। কিছু গান মানুষের জীবনের সঙ্গে এমনভাবে মিশে থাকে যে, তার কয়েকটি পঙ্‌ক্তিই ফিরিয়ে আনে একটি উঠোন, একটি বর্ষার দুপুর কিংবা বহুদিনের ভুলে থাকা মুখ।",
          en: "A song is never only something to hear. Some are so bound up with a life that a few lines bring back a courtyard, a monsoon afternoon, or a face long forgotten.",
        }}
      />

      <section className="angon-container pb-[var(--section-y-lg)]">
        <div className="angon-grid-loose md:grid-cols-3">
          {songs.map((song, index) => (
            <Reveal key={song.slug} delay={index * 70}>
              <SongCard song={song} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
