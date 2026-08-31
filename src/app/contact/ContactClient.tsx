"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import PageHeader from "@/components/layout/PageHeader";

/**
 * The footer linked to `/contact` before this page existed.
 *
 * There is no form here on purpose: a submit button with no backend behind it
 * would quietly discard whatever someone wrote. The page points at the routes
 * that do work instead.
 */
export default function ContactClient() {
  const { pick } = useLanguage();

  return (
    <main className="angon-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "যোগাযোগ", en: "Contact" } }]}
        label="Get in touch"
        title={{ bn: "যোগাযোগ", en: "Contact" }}
        lead={{
          bn: "আঙন এখনও নির্মাণাধীন। যোগাযোগের স্থায়ী ব্যবস্থা তৈরি না হওয়া পর্যন্ত নিচের পথগুলি খোলা আছে।",
          en: "Angon is still being built. Until a permanent contact system exists, these are the routes that are open.",
        }}
      />

      <div className="angon-container pb-[var(--section-y-lg)]">
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/contribution" className="angon-card">
            <span className="angon-archive-label">
              {pick("অবদান", "Contribute")}
            </span>

            <h2 className="angon-card-title mt-4">
              {pick("লেখা বা তথ্য পাঠান", "Send writing or information")}
            </h2>

            <p className="angon-card-copy">
              {pick(
                "গান, গল্প, ভ্রমণের অভিজ্ঞতা, শিল্পী বা বাদ্যযন্ত্র সম্পর্কে আপনার জানা কথা কীভাবে যুক্ত করিবেন—তাহার বিস্তারিত এই পাতায়।",
                "How to add a song, story, journey, artist or instrument you know about.",
              )}
            </p>
          </Link>

          <Link href="/about" className="angon-card">
            <span className="angon-archive-label">
              {pick("পরিচিতি", "About")}
            </span>

            <h2 className="angon-card-title mt-4">
              {pick("আঙন কী এবং কেন", "What Angon is, and why")}
            </h2>

            <p className="angon-card-copy">
              {pick(
                "এই প্রকল্পের উদ্দেশ্য, নীতি ও পরিকল্পনা সম্পর্কে জানুন।",
                "The purpose, principles and plans behind this project.",
              )}
            </p>
          </Link>
        </div>

        <div className="angon-notice mt-8 max-w-[68ch]">
          <p>
            {pick(
              "একটি প্রকৃত যোগাযোগ ফর্ম যুক্ত করিতে হইলে একটি সার্ভার প্রয়োজন। ফর্মটি এখন রাখিলে লেখা কোথাও পৌঁছাইত না—তাই রাখা হয় নাই।",
              "A working contact form needs a server behind it. Adding one now would mean messages went nowhere, so it has been left out until there is somewhere for them to go.",
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
