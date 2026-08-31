"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import PageHeader from "@/components/layout/PageHeader";
import TranslationNotice from "@/components/content/TranslationNotice";
import Reveal from "@/components/ui/Reveal";

/**
 * The long-form Bangla essay below is original editorial writing. It is kept
 * exactly as written; English readers see it in Bangla with a notice rather
 * than a machine translation.
 */
const essay = [
  "আঙন এক দীর্ঘমেয়াদি চিন্তা হইতে জন্ম লইয়াছে— বাংলার সংস্কৃতি, স্মৃতি, মানুষ ও মাটির বিচিত্র গল্পগুলিকে একত্র রাখিবার এক উন্মুক্ত স্থান নির্মাণের ইচ্ছা হইতে।",
  "বাংলার গান, দোতারা, তবলা, লোককথা, নকশিকাঁথা, হাওরের জীবন, পথের গল্প কিংবা কোনো অখ্যাত শিল্পীর দীর্ঘ সাধনা—কোনোটিই আমাদের কাছে ছোট নহে।",
];

const essayAfterQuote = [
  "এখানে সংগীত থাকিবে, শেখার উপকরণ থাকিবে, প্রামাণ্যচিত্র থাকিবে, থাকিবে গল্প ও প্রবন্ধ। পর্যটনের কথাও থাকিবে—তবে কেবল দর্শনীয় স্থানের তালিকা হিসাবে নহে; মানুষের জীবন ও জনপদের সঙ্গে তাহার সম্পর্কের কথাও থাকিবে।",
  "অদৃশ্য সাংস্কৃতিক ঐতিহ্য, টেকসই পর্যটন, স্থানীয় জ্ঞান, কারুশিল্প এবং মানুষের নিজস্ব কথাগুলিও এই সংরক্ষণাগারের অংশ হইবে।",
];

export default function AboutContent() {
  const { lang, pick } = useLanguage();

  return (
    <main className="angon-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "আমাদের কথা", en: "About" } }]}
        label="About Angon"
        title={{ bn: "এই আঙন কেন?", en: "Why this courtyard?" }}
        lead={{
          bn: "বাংলাকে কেবল সংরক্ষণ করিবার জন্য নহে; তাহাকে জানিবার, শুনিবার এবং নূতন করিয়া আবিষ্কার করিবার জন্য।",
          en: "Not only to preserve Bengal, but to know it, listen to it, and discover it anew.",
        }}
      />

      <section className="angon-band">
        <div className="angon-container angon-section">
          <div className="mx-auto angon-narrow">
            {lang === "en" ? <TranslationNotice className="mb-10" /> : null}

            <div className="angon-prose" lang="bn">
              {essay.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <blockquote>
                সংস্কৃতি তখনই বাঁচিয়া থাকে, যখন মানুষ তাহার কথা বলা বন্ধ করে না।
              </blockquote>

              <h2>আঙনে কী থাকিবে?</h2>

              {essayAfterQuote.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="angon-container angon-section">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              href: "/journal/angon-er-kotha",
              label: pick("পড়ুন", "Read"),
              title: pick("আঙনের কথা", "The story of Angon"),
            },
            {
              href: "/contribution",
              label: pick("অবদান রাখুন", "Contribute"),
              title: pick("আপনিও বলুন", "Add your voice"),
            },
            {
              href: "/heritage",
              label: pick("অন্বেষণ করুন", "Explore"),
              title: pick("জীবন্ত ঐতিহ্য", "Living heritage"),
            },
          ].map((card, index) => (
            <Reveal key={card.href} delay={index * 70}>
              <Link href={card.href} className="angon-card block h-full">
                <span className="angon-archive-label">{card.label}</span>
                <h2 className="angon-card-title mt-4">{card.title}</h2>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
