"use client";

import { useCallback, useEffect, useState } from "react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

const STORAGE_KEY = "angon-contributor-draft";

type Draft = {
  title: string;
  category: string;
  region: string;
  intro: string;
  body: string;
  updatedAt: string;
};

const emptyDraft: Draft = {
  title: "",
  category: "journal",
  region: "",
  intro: "",
  body: "",
  updatedAt: "",
};

const categories = [
  "journal",
  "story",
  "travel",
  "music",
  "heritage",
  "research",
] as const;

/**
 * Draft editor.
 *
 * Drafts are saved to this browser's localStorage only. There is no editorial
 * submission backend yet, so "Submit for review" stays disabled rather than
 * pretending a draft has been sent somewhere.
 */
export default function WriteEditor() {
  const { lang, t, pick } = useLanguage();

  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [saved, setSaved] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw) {
        setDraft({ ...emptyDraft, ...(JSON.parse(raw) as Partial<Draft>) });
      }
    } catch {
      // Corrupt or unavailable storage: start from an empty draft.
    }

    setHydrated(true);
  }, []);

  const update = useCallback(
    <K extends keyof Draft>(key: K, value: Draft[K]) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
      setSaved(false);
    },
    [],
  );

  const saveDraft = useCallback(() => {
    const next: Draft = { ...draft, updatedAt: new Date().toISOString() };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setDraft(next);
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [draft]);

  const categoryLabels: Record<string, string> = {
    journal: pick("জার্নাল", "Journal"),
    story: pick("গল্প", "Story"),
    travel: pick("ভ্রমণ", "Travel"),
    music: pick("সংগীত", "Music"),
    heritage: pick("ঐতিহ্য", "Heritage"),
    research: pick("গবেষণা", "Research"),
  };

  return (
    <main className="py-8 md:py-12 md:pl-10">
      <div className="max-w-3xl">
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="angon-archive-label">{t("account.write")}</p>
            <h1 className="angon-h2 mt-4">{pick("নতুন লেখা", "New piece")}</h1>
          </div>

          <p
            className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            aria-live="polite"
          >
            {saved
              ? pick("খসড়া সংরক্ষিত", "Draft saved")
              : pick("সংরক্ষিত হয় নাই", "Not saved")}
          </p>
        </header>

        <form
          className="mt-10 space-y-8"
          onSubmit={(event) => {
            event.preventDefault();
            saveDraft();
          }}
        >
          <div>
            <label htmlFor="draft-title" className="angon-label">
              {pick("শিরোনাম", "Title")}
            </label>

            <input
              id="draft-title"
              type="text"
              value={hydrated ? draft.title : ""}
              onChange={(event) => update("title", event.target.value)}
              placeholder={pick("লেখাটির একটি নাম দিন", "Give this a title")}
              className="angon-input mt-2.5"
              autoComplete="off"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="draft-category" className="angon-label">
                {t("common.category")}
              </label>

              <select
                id="draft-category"
                value={hydrated ? draft.category : "journal"}
                onChange={(event) => update("category", event.target.value)}
                className="angon-input mt-2.5"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {categoryLabels[category]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="draft-region" className="angon-label">
                {t("common.region")}
              </label>

              <input
                id="draft-region"
                type="text"
                value={hydrated ? draft.region : ""}
                onChange={(event) => update("region", event.target.value)}
                placeholder={pick("যেমন — সিলেট", "For example — Sylhet")}
                className="angon-input mt-2.5"
                autoComplete="off"
              />
            </div>
          </div>

          <div>
            <label htmlFor="draft-intro" className="angon-label">
              {pick("সংক্ষিপ্ত ভূমিকা", "Short introduction")}
            </label>

            <textarea
              id="draft-intro"
              rows={4}
              value={hydrated ? draft.intro : ""}
              onChange={(event) => update("intro", event.target.value)}
              placeholder={pick(
                "লেখাটির শুরুতে পাঠককে একটু থামিয়ে রাখার মতো কয়েকটি কথা…",
                "A few lines to hold the reader at the start…",
              )}
              className="angon-input mt-2.5 resize-none"
            />
          </div>

          <div>
            <label htmlFor="draft-body" className="angon-label">
              {pick("আপনার লেখা", "Your writing")}
            </label>

            <textarea
              id="draft-body"
              rows={16}
              value={hydrated ? draft.body : ""}
              onChange={(event) => update("body", event.target.value)}
              placeholder={pick("এখানে লিখুন…", "Write here…")}
              className="angon-input mt-2.5 resize-y leading-[1.9]"
            />
          </div>

          <div className="angon-actions-stack flex flex-col gap-3 border-t border-[var(--line)] pt-8 sm:flex-row">
            <button
              type="button"
              onClick={saveDraft}
              className="angon-button-outline"
            >
              {saved
                ? pick("সংরক্ষিত", "Saved")
                : pick("খসড়া সংরক্ষণ করুন", "Save draft")}
            </button>

            <button
              type="button"
              className="angon-button"
              disabled
              title={pick(
                "সম্পাদকীয় পর্যালোচনা এখনও চালু হয় নাই",
                "Editorial review is not available yet",
              )}
            >
              {pick("পর্যালোচনায় পাঠান", "Submit for review")}
            </button>
          </div>

          <p className="angon-notice">
            {pick(
              "খসড়া কেবল এই ব্রাউজারে সংরক্ষিত হয়। সম্পাদকীয় পর্যালোচনা ও প্রকাশনার জন্য একটি সার্ভার প্রয়োজন, যাহা এখনও যুক্ত হয় নাই—তাই “পর্যালোচনায় পাঠান” নিষ্ক্রিয় রাখা হইয়াছে। ব্রাউজারের তথ্য মুছিলে খসড়াও মুছিয়া যাইবে।",
              "Drafts are saved in this browser only. Editorial review and publishing need a server, which is not connected yet, so “Submit for review” is disabled. Clearing your browser data will delete the draft.",
            )}
          </p>

          {draft.updatedAt ? (
            <p className="angon-typewriter uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {t("account.lastEdited")} ·{" "}
              {new Date(draft.updatedAt).toLocaleString(
                lang === "bn" ? "bn-BD" : "en-GB",
              )}
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}
