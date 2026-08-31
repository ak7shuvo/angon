"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";

export default function DocumentaryIntro() {
  const { t, pick } = useLanguage();

  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "প্রামাণ্যচিত্র", en: "Documentary" } }]}
        label="Documentary archive"
        title={{ bn: "ক্যামেরার চোখে বাংলা", en: "Bengal through the lens" }}
        lead={{
          bn: "কিছু গল্প লিখে বলা যায় না। নদীর পাড়ে বসে থাকা একজন মানুষ, রাতের অন্ধকারে বাজতে থাকা দোতারা, কিংবা কোনো গ্রামের হারিয়ে যেতে থাকা কারিগর—তাদের কাছে যেতে হয়, দেখতে হয়।",
          en: "Some stories cannot be written down. A person sitting by the river, a dotara playing in the dark, a village craftsman slowly disappearing — you have to go to them and watch.",
        }}
      />

      <section className="angon-paper-earth">
        <div className="angon-container angon-section">
          <Reveal>
            <span className="angon-archive-label">
              Watch · Listen · Remember
            </span>

            <h2 className="angon-h2 mt-5 max-w-[22ch]">
              {pick(
                "আঙনের প্রামাণ্যচিত্রগুলো মানুষের গল্পকে মানুষের কাছেই ফিরিয়ে দেয়।",
                "Angon's documentaries return people's stories to the people themselves.",
              )}
            </h2>

            <p className="mt-8 max-w-[60ch] text-[1.05rem] leading-[1.9] text-[rgba(247,240,227,0.78)]">
              {pick(
                "এখানে প্রকাশিত ভিডিওগুলো YouTube-এর সঙ্গে যুক্ত থাকবে। আঙনের পাতাতেই দেখা যাবে ভিডিওর প্রচ্ছদ, পরিচিতি ও গল্পের প্রেক্ষাপট—তারপর চাইলে পুরো চলচ্চিত্রে যাওয়া যাবে।",
                "The films here are hosted on YouTube. Angon's own pages carry the cover, the introduction and the context of each story — and from there you can go to the full film.",
              )}
            </p>

            <Link
              href="/watch"
              className="angon-button mt-10 border-[rgba(247,240,227,0.4)] bg-transparent text-[var(--paper-light)] hover:border-[var(--paper-light)] hover:bg-[rgba(247,240,227,0.1)]"
            >
              {t("common.watchNow")}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
