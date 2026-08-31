import type { Metadata } from "next";

import { places } from "@/data/editorial";
import PlaceCard from "@/components/tourism/PlaceCard";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";
import TourismNotes from "@/components/tourism/TourismNotes";

export const metadata: Metadata = {
  title: "পথের গল্প",
  description:
    "বাংলাদেশের স্থান, সংস্কৃতি, মানুষ ও দায়িত্বশীল ভ্রমণ নিয়ে আঙনের ভ্রমণ সংগ্রহ।",
  alternates: { canonical: "/tourism" },
};

export default function TourismPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "ভ্রমণ", en: "Tourism" } }]}
        label="Travel · Place · People"
        title={{ bn: "পথের গল্প", en: "Stories of the road" }}
        lead={{
          bn: "কোনো জায়গায় পৌঁছানোই ভ্রমণের শেষ নয়। জায়গাটিকে বোঝাই আসল ভ্রমণ।",
          en: "Arriving somewhere is not the end of a journey. Understanding the place is the journey.",
        }}
      />

      <section className="angon-band">
        <div className="angon-container angon-section">
          <div className="angon-grid-loose md:grid-cols-3">
            {places.map((place, index) => (
              <Reveal key={place.slug} delay={index * 70}>
                <PlaceCard place={place} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TourismNotes />
    </main>
  );
}
