"use client";

import Link from "next/link";

import { articles } from "@/data/editorial";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import ArticleCard from "@/components/editorial/ArticleCard";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";

export default function JournalIndex() {
  const { lang, pick } = useLanguage();

  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "আঙনের লেখা", en: "Angon's writing" } }]}
        label="Journal · Essays · Stories"
        title={{ bn: "আঙনের লেখা", en: "Angon's writing" }}
        lead={{
          bn: "খুব দ্রুত পড়ে ফেলার জন্য নয়—কিছু লেখা একটু থেমে পড়তে হয়। মানুষ, মাটি, সংস্কৃতি, ভ্রমণ আর আমাদের চারপাশে ধীরে ধীরে হারিয়ে যাওয়া গল্পগুলোর কাছে ফিরে যাওয়ার এই ছোট্ট জায়গা।",
          en: "Not for reading quickly. Some writing asks you to slow down — to return to people, land, culture, travel, and the stories quietly disappearing around us.",
        }}
      />

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="Recent writing"
            title={{ bn: "সাম্প্রতিক লেখা", en: "Recent writing" }}
          />

          <div className="angon-grid-loose mt-10 md:grid-cols-3">
            {articles.map((article, index) => (
              <Reveal key={article.slug} delay={index * 70}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="angon-container angon-section">
        <SectionIntro
          label="The index"
          title={{
            bn: "লেখার পুরোনো পাতাগুলো।",
            en: "The older pages.",
          }}
          copy={{
            bn: "প্রতিটি লেখা সময়ের একটি ছোট চিহ্ন। এই সূচিতে ফিরে পাওয়া যাবে আঙনে জমতে থাকা সেইসব ভাবনা, স্মৃতি ও গল্প।",
            en: "Each piece is a small mark in time. This index gathers the thoughts, memories and stories collecting in Angon.",
          }}
        />

        <div className="angon-index mt-10">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="angon-index-row group"
            >
              <span className="angon-index-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="angon-index-title transition-transform duration-300 group-hover:translate-x-1">
                {localizeText(lang, article.title)}
              </span>

              <span className="angon-index-meta">
                {pick("প্রবন্ধ · আঙন", "Essay · Angon")}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
