"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Breadcrumb from "@/components/content/Breadcrumb";
import TranslationNotice from "@/components/content/TranslationNotice";
import Reveal from "@/components/ui/Reveal";

/**
 * Angon's opening essay.
 *
 * This is original literary Bangla writing. It is preserved word for word and
 * is deliberately not translated — English readers see the original with a
 * notice explaining why.
 */
const essay = {
  "opening": [
    "বাংলার কথা বলিতে গেলে প্রথমেই মনে পড়ে না কোনো প্রাসাদ, কোনো রাজপথ, কোনো নগরীর কোলাহল। মনে পড়ে একখানি মেঠোপথ, বর্ষার জল, দূরের তালগাছ, উঠানের কোণে বসিয়া থাকা এক বৃদ্ধ, কিংবা সন্ধ্যার পরে কোনো অচেনা কণ্ঠে ভেসে আসা একটি গান।",
    "এই বাংলার ইতিহাস কেবল পুঁথির পাতায় লিখিত নহে। ইহার অনেকখানি লেখা আছে মানুষের স্মৃতিতে, কথায়, গানে, কারুকার্যে এবং দৈনন্দিন জীবনের অগণিত ছোট ছোট আচারে। যে কথা লিখিত হয় নাই, তাহাই হয়তো কোনো কোনো দিন সবচেয়ে বেশি দিন বাঁচিয়া থাকে।"
  ],
  "quote1": "“বাংলাকে কেবল দেখিবার নহে— শুনিবার, ছুঁইবার এবং স্মরণ করিবারও প্রয়োজন আছে।”",
  "haor": [
    "হাওরের কথা ধরিয়া দেখুন। বর্ষাকালে যেখানে পথ হারাইয়া যায় জলের ভিতরে, নৌকাই হয় পথের ভাষা। জলের উপর ভাসিয়া চলে মানুষ, ধান, গান এবং জীবনের প্রয়োজনীয় সমস্ত আয়োজন। শীত এলে সেই একই জলরাশি পশ্চাদপসরণ করে; জেগে ওঠে মাটি, ফসলের মাঠ, পাখির পদচিহ্ন এবং মানুষের পুরাতন চলার পথ।",
    "এই পরিবর্তনের ভিতরেই একটি জনপদের জীবন গড়ে ওঠে। ঋতু বদলায়, জল বাড়ে, জল নামে; কিন্তু মানুষের স্মৃতি তাহার সহিত চলিতে থাকে। কোনো মাঝির কণ্ঠে, কোনো কৃষকের কথায়, কোনো মায়ের গাওয়া ঘুমপাড়ানি গানে তাহার চিহ্ন রয়ে যায়।"
  ],
  "kanthaHeading": "নকশিকাঁথার ভিতরে যে দেশ",
  "kantha": [
    "একটি পুরাতন নকশিকাঁথা খুলিলে কেবল সুতো ও কাপড় দেখা যায় না। সেখানে দেখা যায় একটি পরিবারের সময়। কখনো ফুল, কখনো পাখি, কখনো নদী, কখনো মানুষের মুখ—সেলাইয়ের পর সেলাইয়ে জমিয়া থাকে এক জীবনের কথা।",
    "যে হাত সেই কাঁথা সেলাই করিয়াছিল, তাহার নাম হয়তো ইতিহাসে লেখা নাই। কিন্তু তাহার আঙুলের চলন একটি সময়কে ধরে রাখিয়াছে। সেই কারণেই ঐতিহ্য কেবল অতীত নহে; ঐতিহ্য বর্তমানের ভিতর দিয়াই অতীতকে বহন করিয়া চলে।"
  ],
  "quote2": "“যে মাটি মানুষের স্মৃতি ধারণ করে, তাহাকে কেবল ভূমি বলিলে তাহার অর্ধেক পরিচয়ই বলা হয়।”",
  "whyHeading": "আঙন কেন",
  "why": [
    "আঙন সেইসব কথার জন্য, যাহারা এখনও হারাইয়া যায় নাই; আবার যাহারা হারাইয়া যাওয়ার আশঙ্কায় আছে। এখানে গান থাকিবে, কিন্তু কেবল গান নহে। থাকিবে দোতারা, তবলা, বাদ্যযন্ত্রের শিক্ষা; থাকিবে মানুষের গল্প, পথের গল্প, জনপদের গল্প।",
    "থাকিবে পর্যটনের কথাও—কিন্তু কেবল কোথায় যাইতে হইবে তাহার তালিকা হিসাবে নহে। কোনো স্থানের সঙ্গে মানুষের সম্পর্ক কী, তাহার মাটি, জল, খাদ্য, উৎসব ও স্মৃতির ভিতরে সেই স্থান কীভাবে বাঁচিয়া আছে— সেই কথাও বলা হইবে।",
    "কারণ একটি দেশকে জানিবার জন্য তাহার দর্শনীয় স্থানগুলি দেখাই যথেষ্ট নহে। তাহার মানুষের কাছে বসিতে হয়। তাহাদের কথা শুনিতে হয়। তাহাদের নীরবতাও বুঝিতে হয়।"
  ],
  "pullLine": "আঙন কোনো জাদুঘর নহে। ইহা স্মৃতির সহিত বর্তমানের এক আলাপ।",
  "closingParas": [
    "এই পথ দীর্ঘ। হয়তো কোনো একদিন কোনো গ্রামের অচেনা শিল্পীর গান এখানে স্থান পাইবে। কোনো বৃদ্ধ কারিগরের হাতের কাজের কথা লেখা হইবে। কোনো হাওরপাড়ের মানুষের জীবনকথা রেকর্ড হইবে। কোনো বিস্মৃত বাদ্যযন্ত্র আবার নতুন কোনো হাতে বাজিবে।",
    "সেই প্রত্যাশাতেই এই আঙনের শুরু। মাটি হইতে মাটির মানুষের কাছে, মানুষের কাছ হইতে স্মৃতির কাছে, আর স্মৃতি হইতে আগামী দিনের কাছে— একটি কথোপকথন চলুক।"
  ],
  "closingLine": "এই আঙন সকলের। যে কথা বলিবার আছে, সে কথা আসুক।"
} as const;

export default function AngonErKotha() {
  const { lang, pick } = useLanguage();

  const onward = [
    {
      href: "/music",
      label: "Music",
      title: "বাংলার গান",
      copy: "সুরের ভিতর দিয়ে মানুষের কাছে।",
    },
    {
      href: "/heritage",
      label: "Heritage",
      title: "জীবন্ত ঐতিহ্য",
      copy: "মানুষের জীবনের ভিতরে বেঁচে থাকা উত্তরাধিকার।",
    },
    {
      href: "/tourism",
      label: "Journey",
      title: "পথ ও জনপদ",
      copy: "জায়গাকে নয়, জায়গার জীবনকে চিনে নেওয়া।",
    },
  ];

  return (
    <main className="angon-detail">
      <article>
        <header className="angon-container angon-page-head">
          <Breadcrumb
            items={[
              { label: { bn: "আঙনের লেখা", en: "Journal" }, href: "/journal" },
              { label: "আঙন : জল, মাটি ও মানুষের কথকতা" },
            ]}
          />

          <p>
            <span className="angon-archive-label">Angon Journal · 01</span>
          </p>

          <h1 className="angon-page-title" lang="bn">
            আঙন : জল, মাটি ও মানুষের কথকতা
          </h1>

          <p className="angon-page-lead" lang="bn">
            হাওরের জল, নকশিকাঁথার সেলাই, মাটির গন্ধ এবং মানুষের মুখে মুখে
            বেঁচে থাকা বাংলার এক অনন্ত কথকতা।
          </p>

          <div className="angon-meta">
            <span>Music · Memory · Land</span>
          </div>
        </header>

        <div className="angon-band">
          <div className="angon-container angon-section">
            <div className="mx-auto angon-narrow">
              {lang === "en" ? <TranslationNotice className="mb-10" /> : null}

              <div className="angon-prose" lang="bn">
                {essay.opening.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <blockquote>{essay.quote1}</blockquote>

                {essay.haor.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <h2>{essay.kanthaHeading}</h2>

                {essay.kantha.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <blockquote>{essay.quote2}</blockquote>

                <h2>{essay.whyHeading}</h2>

                {essay.why.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="my-14 border-y border-[var(--line)] py-10">
                <p className="angon-archive-label">A living archive</p>

                <p
                  className="angon-bangla mt-4 text-2xl leading-[1.7] md:text-3xl"
                  lang="bn"
                >
                  {essay.pullLine}
                </p>
              </div>

              <div className="angon-prose" lang="bn">
                {essay.closingParas.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p
                className="angon-serif mt-12 text-3xl leading-[1.5] text-[var(--earth-dark)] md:text-4xl"
                lang="bn"
              >
                {essay.closingLine}
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="angon-container angon-section">
        <h2 className="angon-h3">{pick("এই কথার পর", "Where to go next")}</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {onward.map((card, index) => (
            <Reveal key={card.href} delay={index * 70}>
              <Link href={card.href} className="angon-card block h-full">
                <span className="angon-archive-label">{card.label}</span>

                <h3 className="angon-card-title mt-4" lang="bn">
                  {card.title}
                </h3>

                <p className="angon-card-copy" lang="bn">
                  {card.copy}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
