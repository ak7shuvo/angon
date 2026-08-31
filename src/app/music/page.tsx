import type { Metadata } from "next";

import { artists, instruments, songs } from "@/data/music";
import ArtistCard from "@/components/music/ArtistCard";
import InstrumentCard from "@/components/music/InstrumentCard";
import SongCard from "@/components/music/SongCard";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";
import ArchiveCounts from "@/components/content/ArchiveCounts";

export const metadata: Metadata = {
  title: "সংগীত",
  description:
    "বাংলার লোকসংগীত, শিল্পী, গানের কথা ও বাদ্যযন্ত্রের একটি জীবন্ত সংরক্ষণাগার।",
  alternates: { canonical: "/music" },
};

export default function MusicPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "সংগীত", en: "Music" } }]}
        label="The musical archive"
        title={{ bn: "বাংলার গান", en: "Songs of Bengal" }}
        lead={{
          bn: "নদীর ধারে, উঠোনের কোণে, মাঠের আলপথে—মানুষের মুখে মুখে যে গান বেঁচে থাকে, তারই কিছু সুর ও স্মৃতির কাছে ফিরে আসা।",
          en: "By the river, in the corner of a courtyard, along the path through a field — a return to the songs that survive in people's mouths, and the memories they carry.",
        }}
      />

      <div className="angon-container pb-[var(--block-y)]">
        <ArchiveCounts
          counts={[
            { value: songs.length, key: "counts.songs" },
            { value: artists.length, key: "counts.artists" },
            { value: instruments.length, key: "counts.instruments" },
          ]}
        />
      </div>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="Lyrics archive"
            title={{ bn: "গানের কথা", en: "The lyrics" }}
            copy={{
              bn: "সুর হারিয়ে গেলেও কথা থেকে যায়। কখনও মানুষের মুখে, কখনও পুরোনো খাতার পাতায়, কখনও কেবল স্মৃতির ভিতর।",
              en: "Even when a melody is lost, the words remain — in people's mouths, on the pages of an old notebook, or only in memory.",
            }}
          />

          <div className="angon-grid-loose mt-10 md:grid-cols-3">
            {songs.map((song, index) => (
              <Reveal key={song.slug} delay={index * 70}>
                <SongCard song={song} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="angon-container angon-section">
        <SectionIntro
          label="People of music"
          title={{
            bn: "যাঁদের কণ্ঠে ও হাতে গান পথ খুঁজে নেয়।",
            en: "Those in whose voices and hands songs find their way.",
          }}
          copy={{
            bn: "একজন শিল্পীর পরিচয় কেবল তাঁর গাওয়া গান দিয়ে শেষ হয় না। তাঁর সময়, মাটি, সাধনা ও চারপাশের মানুষও সেই সুরের অংশ।",
            en: "An artist is not defined by their songs alone. Their time, their soil, their practice and the people around them are part of the melody too.",
          }}
        />

        <div className="angon-grid-loose mt-10 md:grid-cols-3">
          {artists.map((artist, index) => (
            <Reveal key={artist.slug} delay={index * 70}>
              <ArtistCard artist={artist} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="Instrument archive"
            title={{
              bn: "কাঠ, তার, চামড়া আর মানুষের হাতের তৈরি শব্দ।",
              en: "Sound made from wood, string, skin and human hands.",
            }}
            copy={{
              bn: "বাদ্যযন্ত্র কেবল একটি যন্ত্র নয়। তার গড়ন, কাঠের গন্ধ, বাজানোর কায়দা এবং তাকে ঘিরে থাকা মানুষের গল্প—সব মিলিয়েই তার পরিচয়।",
              en: "An instrument is more than a tool. Its shape, the smell of its wood, the way it is played and the stories gathered around it all make up what it is.",
            }}
          />

          <div className="angon-grid-loose mt-10 md:grid-cols-2">
            {instruments.map((instrument, index) => (
              <Reveal key={instrument.slug} delay={index * 70}>
                <InstrumentCard instrument={instrument} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
