import type { Metadata } from "next";

import { artists } from "@/data/music";
import ArtistCard from "@/components/music/ArtistCard";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "শিল্পী",
  description: "বাংলার লোকসংগীতের শিল্পী, সাধক ও গীতিকারদের পরিচিতি।",
  alternates: { canonical: "/music/artists" },
};

export default function ArtistsPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[
          { label: { bn: "সংগীত", en: "Music" }, href: "/music" },
          { label: { bn: "শিল্পী", en: "Artists" } },
        ]}
        label="People of music"
        title={{ bn: "শিল্পী", en: "Artists" }}
      />

      <section className="angon-container pb-[var(--section-y-lg)]">
        <SectionIntro
          label="Angon archive"
          title={{
            bn: "যাঁরা গানকে এক প্রজন্ম থেকে আরেক প্রজন্মে পৌঁছে দিয়েছেন।",
            en: "Those who carried song from one generation to the next.",
          }}
          copy={{
            bn: "বাংলার সংগীতের ইতিহাস কেবল বিখ্যাত নামের ইতিহাস নয়। অজস্র মানুষ তাঁদের নিজস্ব কণ্ঠ, সাধনা ও জীবনযাপনের ভিতর দিয়ে গানকে এক প্রজন্ম থেকে আরেক প্রজন্মে পৌঁছে দিয়েছেন।",
            en: "The history of Bengali music is not only a history of famous names. Countless people carried song forward through their own voices, practice and daily lives.",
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
    </main>
  );
}
