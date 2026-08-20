import Link from "next/link";
import Breadcrumb from "@/components/content/Breadcrumb";

const contributionTypes = [
  {
    title: "গল্প ও স্মৃতিকথা",
    english: "Stories & Memoirs",
    text: "নিজের দেখা কোনো মানুষ, কোনো উঠান, কোনো বর্ষার দুপুর কিংবা বহুদিন আগের একটি ছোট্ট ঘটনা—যে গল্পটি মনে রয়ে গেছে, সেটিই লিখে পাঠাতে পারেন।",
  },
  {
    title: "ভ্রমণকথা",
    english: "Travel Writing",
    text: "ভ্রমণকে শুধু কোথায় গেলেন তার তালিকা না বানিয়ে, পথের মানুষ, গন্ধ, শব্দ আর জায়গাটির নিজস্ব স্বরটুকুও লিখে রাখুন।",
  },
  {
    title: "গান ও বাদ্যযন্ত্র",
    english: "Music & Instruments",
    text: "লোকগান, দোতারা, বাঁশি, ঢোল, তবলা কিংবা কোনো পুরোনো সুরের কথা জানেন? আপনার জানা কথাটি আমাদের সংগ্রহে যোগ করতে পারেন।",
  },
  {
    title: "ঐতিহ্য ও সংস্কৃতি",
    english: "Heritage & Culture",
    text: "কোনো আচার, কারুশিল্প, লোকবিশ্বাস কিংবা হারিয়ে যেতে বসা কোনো প্রথার কথা লিখে রাখুন—যতদিন মানুষ মনে রাখে, ততদিন গল্পটি বেঁচে থাকে।",
  },
  {
    title: "গবেষণা ও প্রবন্ধ",
    english: "Research & Essays",
    text: "বাংলার সংস্কৃতি, পর্যটন, ঐতিহ্য, sustainable tourism কিংবা intangible cultural heritage নিয়ে আপনার গবেষণা ও ভাবনা আমাদের সঙ্গে ভাগ করে নিতে পারেন।",
  },
  {
    title: "ছবি ও মাঠের নথি",
    english: "Field Notes",
    text: "কোনো জায়গা, শিল্পী, বাদ্যযন্ত্র, উৎসব কিংবা মানুষের জীবন নিয়ে ছবি, সাক্ষাৎকার বা মাঠ-নোট থাকলে সেটিও আমাদের জানাতে পারেন।",
  },
];

export default function ContributionPage() {
  return (
    <main className="angon-editorial-page">

      {/* INTRO */}
      <section className="angon-container py-16 md:py-24">

        <Breadcrumb items={[{ label: "অবদান রাখুন" }]} />

        <div className="mt-16 max-w-5xl">

          <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Contribute to Angon
          </p>

          <h1 className="angon-bangla mt-5 text-5xl leading-[1.25] md:text-8xl">
            আপনার কথাটিও
            <br />
            এখানে থাকুক।
          </h1>

          <p className="angon-serif mt-8 max-w-3xl text-xl leading-9 text-[var(--ink-soft)] md:text-3xl md:leading-[1.8]">
            বাংলার গল্প শুধু বইয়ের পাতায় লেখা থাকে না।
            কোনো মানুষের মুখে, কোনো পুরোনো গানের কলিতে,
            পথের ধারের চায়ের দোকানে কিংবা একটি ভুলে যাওয়া
            গ্রামের নামের মধ্যেও তাহার কিছুটা থেকে যায়।
          </p>

        </div>

      </section>


      {/* MANIFESTO */}
      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">

        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
                Why Contribute
              </p>

              <h2 className="angon-bangla mt-4 text-4xl md:text-5xl">
                কেন লিখবেন?
              </h2>
            </div>

            <div className="max-w-3xl">

              <p className="angon-serif text-xl leading-9 text-[var(--ink-soft)] md:text-2xl md:leading-10">
                অনেক কিছু হারাইয়া যায় খুব নিঃশব্দে।
                একটি গান আর কে গায় না, একটি বাদ্যযন্ত্রের
                শেষ কারিগরটি কোথায় থাকেন, কিংবা একটি
                গ্রামের পুরোনো উৎসবটি কবে শেষবারের মতো
                হইয়াছিল—কেউ লিখিয়া না রাখিলে একদিন
                তাহাদের কোনো চিহ্নই হয়তো খুঁজিয়া পাওয়া যাবে না।
              </p>

              <p className="mt-7 text-sm leading-8 text-[var(--ink-faded)] md:text-base">
                Angon সেইসব ছোট ছোট স্মৃতি, জ্ঞান ও
                অভিজ্ঞতাকে এক জায়গায় রাখিবার চেষ্টা।
                আপনি গবেষক হোন, লেখক হোন, পর্যটক হোন,
                সংগীতশিল্পী হোন কিংবা কেবল নিজের গ্রামের
                গল্পটি জানেন—আপনার জানা কথারও মূল্য আছে।
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* WHAT CAN YOU SEND */}
      <section className="angon-container py-20 md:py-32">

        <div className="max-w-3xl">

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
            What You Can Share
          </p>

          <h2 className="angon-bangla mt-4 text-4xl md:text-5xl">
            কী পাঠাতে পারেন
          </h2>

        </div>


        <div className="mt-14 grid gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">

          {contributionTypes.map((item, index) => (
            <article
              key={item.title}
              className="bg-[var(--paper)] p-7 md:p-10"
            >

              <span className="angon-typewriter text-[8px] text-[var(--earth)]">
                0{index + 1}
              </span>

              <h3 className="angon-bangla mt-6 text-2xl">
                {item.title}
              </h3>

              <p className="angon-typewriter mt-2 text-[7px] uppercase tracking-[0.13em] text-[var(--ink-faded)]">
                {item.english}
              </p>

              <p className="mt-6 text-sm leading-8 text-[var(--ink-faded)]">
                {item.text}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">

        <div className="angon-container py-20 md:py-32">

          <div className="max-w-3xl">

            <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
              The Process
            </p>

            <h2 className="angon-bangla mt-4 text-4xl md:text-5xl">
              কীভাবে কাজটি হয়
            </h2>

          </div>


          <div className="mt-14 grid gap-8 md:grid-cols-4">

            <div>
              <span className="angon-typewriter text-[8px] text-[var(--earth)]">
                01
              </span>

              <h3 className="angon-bangla mt-4 text-xl">
                পরিচয় তৈরি
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--ink-faded)]">
                একটি Contributor account খুলে নিজের
                ছোট্ট পরিচয়টি তৈরি করুন।
              </p>
            </div>


            <div>
              <span className="angon-typewriter text-[8px] text-[var(--earth)]">
                02
              </span>

              <h3 className="angon-bangla mt-4 text-xl">
                লেখা পাঠান
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--ink-faded)]">
                লেখা, ছবি কিংবা মাঠের নোট নিজের
                workspace থেকে জমা দিন।
              </p>
            </div>


            <div>
              <span className="angon-typewriter text-[8px] text-[var(--earth)]">
                03
              </span>

              <h3 className="angon-bangla mt-4 text-xl">
                সম্পাদকীয় দেখা
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--ink-faded)]">
                Angon-এর editorial team লেখা দেখে
                প্রয়োজন হলে সংশোধনের অনুরোধ করবে।
              </p>
            </div>


            <div>
              <span className="angon-typewriter text-[8px] text-[var(--earth)]">
                04
              </span>

              <h3 className="angon-bangla mt-4 text-xl">
                প্রকাশ
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--ink-faded)]">
                অনুমোদিত লেখা Angon-এর archive ও
                journal-এ প্রকাশিত হবে।
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="angon-container py-24 md:py-36">

        <div className="mx-auto max-w-4xl text-center">

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Leave Something Behind
          </p>

          <h2 className="angon-bangla mt-5 text-4xl leading-[1.4] md:text-6xl">
            যে গল্পটি আপনার জানা,
            <br />
            হয়তো আর কারও জানা নেই।
          </h2>

          <p className="angon-serif mx-auto mt-7 max-w-2xl text-lg leading-8 text-[var(--ink-faded)]">
            লিখে রাখুন। হয়তো বহুদিন পরে কেউ সেই
            লেখাটির কাছে ফিরিয়া আসিবে।
          </p>

          <Link
            href="/contributor"
            className="angon-button mt-10 inline-flex"
          >
            Contributor হওয়া শুরু করুন →
          </Link>

        </div>

      </section>

    </main>
  );
}
