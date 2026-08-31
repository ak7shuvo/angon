"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import PageHeader from "@/components/layout/PageHeader";
import SectionIntro from "@/components/layout/SectionIntro";
import Reveal from "@/components/ui/Reveal";

/** Original Bangla copy preserved; English is an editorial rendering. */
const contributionTypes = [
  {
    title: { bn: "গল্প ও স্মৃতিকথা", en: "Stories & memoirs" },
    text: {
      bn: "নিজের দেখা কোনো মানুষ, কোনো উঠান, কোনো বর্ষার দুপুর কিংবা বহুদিন আগেকার কোনো ক্ষুদ্র ঘটনা—যে গল্পটি মনে রহিয়া গিয়াছে, তাহাই লিখিয়া পাঠাইতে পারেন।",
      en: "A person you met, a courtyard, a monsoon afternoon, or some small event from long ago — whichever story has stayed with you, write it and send it.",
    },
  },
  {
    title: { bn: "ভ্রমণকথা", en: "Travel writing" },
    text: {
      bn: "ভ্রমণকে কেবল কোথায় গিয়াছিলেন তাহার তালিকা না বানাইয়া, পথের মানুষ, গন্ধ, শব্দ ও স্থানটির নিজস্ব স্বরটুকুও লিখিয়া রাখুন।",
      en: "Rather than a list of where you went, write down the people on the road, the smells, the sounds, and the particular voice of the place.",
    },
  },
  {
    title: { bn: "গান ও বাদ্যযন্ত্র", en: "Music & instruments" },
    text: {
      bn: "লোকগান, দোতারা, বাঁশি, ঢোল, তবলা কিংবা কোনো পুরাতন সুরের কথা জানেন কি? আপনার জানা কথাটি আমাদের সংগ্রহে যুক্ত করিতে পারেন।",
      en: "Do you know a folk song, a dotara, a flute, a dhol, a tabla, or some old melody? What you know can be added to this collection.",
    },
  },
  {
    title: { bn: "ঐতিহ্য ও সংস্কৃতি", en: "Heritage & culture" },
    text: {
      bn: "কোনো আচার, কারুশিল্প, লোকবিশ্বাস কিংবা লুপ্ত হইতে বসা কোনো প্রথার কথা লিখিয়া রাখুন—যতদিন মানুষ মনে রাখে, ততদিন গল্পটি বাঁচিয়া থাকে।",
      en: "Write down a ritual, a craft, a folk belief, or a custom close to disappearing — a story lives as long as people remember it.",
    },
  },
  {
    title: { bn: "গবেষণা ও প্রবন্ধ", en: "Research & essays" },
    text: {
      bn: "বাংলার সংস্কৃতি, পর্যটন, ঐতিহ্য, টেকসই পর্যটন কিংবা অদৃশ্য সাংস্কৃতিক ঐতিহ্য লইয়া আপনার গবেষণা ও ভাবনা আমাদের সঙ্গে ভাগ করিয়া লইতে পারেন।",
      en: "Share your research and thinking on Bengali culture, travel, heritage, sustainable tourism, or intangible cultural heritage.",
    },
  },
  {
    title: { bn: "ছবি ও মাঠের নথি", en: "Photographs & field notes" },
    text: {
      bn: "কোনো স্থান, শিল্পী, বাদ্যযন্ত্র, উৎসব কিংবা মানুষের জীবন লইয়া ছবি, সাক্ষাৎকার বা মাঠ-নোট থাকিলে তাহাও আমাদের জানাইতে পারেন।",
      en: "If you have photographs, interviews or field notes about a place, artist, instrument, festival or way of life, tell us about those too.",
    },
  },
];

const steps = [
  {
    title: { bn: "পরিচয় তৈরি", en: "Create an identity" },
    text: {
      bn: "একটি অবদানকারী হিসাব খুলিয়া নিজের ক্ষুদ্র পরিচয়টি তৈরি করুন।",
      en: "Open a contributor account and set out who you are, briefly.",
    },
  },
  {
    title: { bn: "লেখা প্রেরণ করুন", en: "Send your writing" },
    text: {
      bn: "লেখা, ছবি কিংবা মাঠের নোট নিজের কর্মক্ষেত্র হইতে জমা দিন।",
      en: "Submit writing, photographs or field notes from your own workspace.",
    },
  },
  {
    title: { bn: "সম্পাদকীয় পর্যালোচনা", en: "Editorial review" },
    text: {
      bn: "আঙনের সম্পাদকীয় দল লেখাটি দেখিয়া প্রয়োজন হইলে সংশোধনের অনুরোধ করিবে।",
      en: "Angon's editors read the piece and ask for changes where needed.",
    },
  },
  {
    title: { bn: "প্রকাশ", en: "Publication" },
    text: {
      bn: "অনুমোদিত লেখা আঙনের সংরক্ষণাগার ও জার্নালে প্রকাশিত হইবে।",
      en: "Accepted pieces are published in Angon's archive and journal.",
    },
  },
];

export default function ContributionContent() {
  const { lang, pick } = useLanguage();
  const localize = (value: { bn: string; en: string }) =>
    lang === "en" ? value.en : value.bn;

  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "অবদান রাখুন", en: "Contribute" } }]}
        label="Contribute to Angon"
        title={{
          bn: "আপনার কথাটিও এখানে থাকুক।",
          en: "Let what you know live here too.",
        }}
        lead={{
          bn: "বাংলার গল্প কেবল বইয়ের পাতায় লিখিত থাকে না। কোনো মানুষের মুখে, কোনো পুরাতন গানের কলিতে, পথের ধারের চায়ের দোকানে কিংবা কোনো বিস্মৃত গ্রামের নামের মধ্যেও তাহার কিছুটা রহিয়া যায়।",
          en: "The story of Bengal is not written only in books. Some of it stays in a person's speech, in the line of an old song, in a roadside tea stall, or in the name of a forgotten village.",
        }}
      />

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="Why contribute"
            title={{ bn: "কেন লিখিবেন?", en: "Why write?" }}
            copy={{
              bn: "অনেক কিছু হারাইয়া যায় বড় নিঃশব্দে। একটি গান আর কে গায় না, একটি বাদ্যযন্ত্রের শেষ কারিগরটি কোথায় থাকেন, কিংবা কোনো গ্রামের পুরাতন উৎসবটি কবে শেষবারের মতো হইয়াছিল—কেহ লিখিয়া না রাখিলে একদিন তাহাদের কোনো চিহ্নই হয়তো খুঁজিয়া পাওয়া যাইবে না।",
              en: "A great deal disappears very quietly. Who no longer sings a certain song, where the last maker of an instrument lives, when a village last held its old festival — unless someone writes it down, one day no trace may remain.",
            }}
          />
        </div>
      </section>

      <section className="angon-container angon-section">
        <SectionIntro
          label="What you can send"
          title={{ bn: "কী পাঠাইতে পারেন", en: "What you can send" }}
        />

        <div className="angon-grid angon-grid-2 mt-10">
          {contributionTypes.map((item, index) => (
            <Reveal key={item.title.bn} delay={index * 55}>
              <article className="h-full bg-[var(--paper)] p-7 md:p-9">
                <h3 className="angon-card-title">{localize(item.title)}</h3>
                <p className="angon-card-copy">{localize(item.text)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <SectionIntro
            label="The process"
            title={{ bn: "যেভাবে কাজটি হয়", en: "How it works" }}
          />

          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title.bn} delay={index * 60}>
                <span className="angon-typewriter text-[var(--earth)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="angon-h3 mt-3 text-xl">
                  {localize(step.title)}
                </h3>

                <p className="angon-card-copy">{localize(step.text)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="angon-container angon-section-lg">
        <div className="mx-auto max-w-3xl text-center">
          <span className="angon-archive-label">
            {pick("কিছু রাখিয়া যান", "Leave something behind")}
          </span>

          <h2 className="angon-h2 mt-5">
            {pick(
              "যে গল্পটি আপনার জানা, হয়তো আর কাহারও জানা নাই।",
              "The story you know may be one no one else knows.",
            )}
          </h2>

          <p className="angon-serif mx-auto mt-6 max-w-[46ch] text-lg leading-[1.8] text-[var(--ink-faded)]">
            {pick(
              "লিখিয়া রাখুন। হয়তো বহুদিন পরে কেহ সেই লেখাটির কাছে ফিরিয়া আসিবে।",
              "Write it down. Someone may return to it long from now.",
            )}
          </p>

          <div className="angon-actions-stack mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className="angon-button">
              {pick("অবদানকারী হন", "Become a contributor")}
            </Link>

            <Link href="/contributor" className="angon-button-outline">
              {pick("অবদানকারীর জায়গা দেখুন", "See the contributor space")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
