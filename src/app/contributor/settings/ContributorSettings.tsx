"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import LanguageSwitch from "@/components/layout/LanguageSwitch";

/**
 * Profile fields need a backend to save to. Rather than render inputs that
 * silently discard whatever is typed, this page states what is not yet
 * possible and points at the preference that does work.
 */
export default function ContributorSettings() {
  const { t, pick } = useLanguage();

  return (
    <main className="py-8 md:py-12 md:pl-10">
      <header>
        <p className="angon-archive-label">{t("account.settings")}</p>
        <h1 className="angon-h2 mt-4">{pick("সেটিংস", "Settings")}</h1>
      </header>

      <section className="mt-10 max-w-xl">
        <h2 className="angon-h3">{pick("ভাষা", "Language")}</h2>

        <p className="angon-body mt-3 text-[0.95rem]">
          {pick(
            "আপনার নির্বাচিত ভাষা এই ব্রাউজারে সংরক্ষিত থাকে।",
            "Your chosen language is stored in this browser.",
          )}
        </p>

        <div className="mt-4 inline-flex border border-[var(--line-strong)]">
          <LanguageSwitch />
        </div>
      </section>

      <hr className="angon-rule my-10 max-w-xl" />

      <section className="max-w-xl">
        <h2 className="angon-h3">{pick("পরিচয়ের তথ্য", "Profile details")}</h2>

        <div className="angon-notice mt-5">
          <p>
            {pick(
              "নাম, অবস্থান ও পরিচিতি সম্পাদনা করিতে হইলে একটি অ্যাকাউন্ট সার্ভার প্রয়োজন, যাহা এখনও যুক্ত হয় নাই। সার্ভার যুক্ত হইলে এই পাতাতেই সম্পাদনা করা যাইবে।",
              "Editing your name, location and bio requires an account server, which is not connected yet. Once it is, you will be able to edit them here.",
            )}
          </p>

          <Link href="/settings" className="angon-link mt-4">
            {t("account.settings")}
          </Link>
        </div>
      </section>
    </main>
  );
}
