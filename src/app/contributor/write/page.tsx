"use client";

import { useState } from "react";

export default function WritePage() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="p-6 md:p-12 lg:p-16">

      <div className="max-w-4xl">

        <div className="flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">

          <div>
            <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Contributor Editor
            </p>

            <h1 className="angon-bangla mt-4 text-4xl md:text-5xl">
              নতুন লেখা
            </h1>
          </div>

          <span className="angon-typewriter text-[7px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
            Draft · Not Published
          </span>

        </div>


        <form className="mt-10 space-y-8">

          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Title
            </label>

            <input
              type="text"
              placeholder="লেখাটির একটি নাম দিন"
              className="angon-input mt-3"
            />
          </div>


          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
                Category
              </label>

              <select className="angon-input mt-3">
                <option>Journal</option>
                <option>Story</option>
                <option>Travel</option>
                <option>Music</option>
                <option>Heritage</option>
                <option>Research</option>
              </select>
            </div>

            <div>
              <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
                Region
              </label>

              <input
                type="text"
                placeholder="যেমন — সিলেট"
                className="angon-input mt-3"
              />
            </div>

          </div>


          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Short Introduction
            </label>

            <textarea
              rows={4}
              placeholder="লেখাটির শুরুতে পাঠককে একটু থামিয়ে রাখার মতো কয়েকটি কথা..."
              className="angon-input mt-3 resize-none"
            />
          </div>


          <div>
            <label className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
              Your Writing
            </label>

            <textarea
              rows={18}
              placeholder="এখানে লিখুন...

কোনো গল্প হঠাৎ করিয়া শুরু হয় না। তার আগে কোথাও হয়তো বৃষ্টি নামে, কোনো মানুষ পথের ধারে দাঁড়ায়, অথবা দূরের ঘর থেকে একটি পুরোনো গান ভেসে আসে..."
              className="angon-input mt-3 resize-y leading-8"
            />
          </div>


          <div className="border border-dashed border-[var(--line)] p-8 text-center">

            <p className="angon-bangla text-lg">
              ছবিও যোগ করতে পারেন
            </p>

            <p className="mt-2 text-xs text-[var(--ink-faded)]">
              JPG, PNG অথবা WebP · সর্বোচ্চ 10MB
            </p>

            <button
              type="button"
              className="angon-button-outline mt-5"
            >
              ছবি নির্বাচন করুন
            </button>

          </div>


          <div className="flex flex-col gap-4 border-t border-[var(--line)] pt-8 sm:flex-row">

            <button
              type="button"
              onClick={() => setSaved(true)}
              className="angon-button-outline"
            >
              {saved ? "Draft Saved ✓" : "Save Draft"}
            </button>

            <button
              type="button"
              className="angon-button"
            >
              Submit for Review →
            </button>

          </div>

          <p className="text-xs leading-6 text-[var(--ink-faded)]">
            লেখা জমা দেওয়ার পর Angon-এর সম্পাদকীয় দল
            বিষয়বস্তুটি দেখিবে। অনুমোদিত হলে লেখাটি
            প্রকাশিত হইবে।
          </p>

        </form>

      </div>

    </main>
  );
}
