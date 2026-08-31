import type { Metadata } from "next";

import { heritage } from "@/data/editorial";
import HeritageCard from "@/components/editorial/HeritageCard";
import PageHeader from "@/components/layout/PageHeader";
import PullQuote from "@/components/editorial/PullQuote";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "জীবন্ত ঐতিহ্য",
  description:
    "গান, আচার, কারুশিল্প ও মানুষের মুখে বেঁচে থাকা বাংলার অদৃশ্য সাংস্কৃতিক ঐতিহ্য।",
  alternates: { canonical: "/heritage" },
};

export default function HeritagePage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "জীবন্ত ঐতিহ্য", en: "Living heritage" } }]}
        label="Intangible cultural heritage"
        title={{ bn: "জীবন্ত ঐতিহ্য", en: "Living heritage" }}
        lead={{
          bn: "ঐতিহ্য মানে শুধু পুরোনো কোনো জিনিস নয়। একটি গান, একটি রান্নার পদ্ধতি, কোনো উৎসবের রীতি, কারও মুখে মুখে চলে আসা গল্প—এসবও মানুষের স্মৃতির উত্তরাধিকার।",
          en: "Heritage is not only old objects. A song, a way of cooking, the custom of a festival, a story passed from mouth to mouth — these too are inherited memory.",
        }}
      />

      <PullQuote>
        যা মানুষের জীবনে বেঁচে থাকে, তারই নাম জীবন্ত ঐতিহ্য।
      </PullQuote>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <div className="angon-grid-loose md:grid-cols-3">
            {heritage.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <HeritageCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
