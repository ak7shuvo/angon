"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Reveal from "@/components/ui/Reveal";

/** Standing guidance panels on responsible travel. */
export default function TourismNotes() {
  const { pick } = useLanguage();

  const notes = [
    {
      label: "Sustainable travel",
      title: pick("কম footprint, বেশি connection", "Lighter footprint, deeper connection"),
      body: pick(
        "স্থানীয় মানুষের কাছ থেকে কেনাকাটা, অপ্রয়োজনীয় plastic এড়িয়ে চলা এবং sensitive ecosystem-এর প্রতি সম্মান—ছোট সিদ্ধান্তগুলোই responsible travel তৈরি করে।",
        "Buying from local people, avoiding unnecessary plastic, and respecting fragile ecosystems — responsible travel is made of small decisions.",
      ),
    },
    {
      label: "Travel notes",
      title: pick("যাওয়ার আগে জানুন", "Know before you go"),
      body: pick(
        "আবহাওয়া, স্থানীয় সংস্কৃতি, পরিবেশগত সংবেদনশীলতা, যাতায়াত এবং স্থানীয় মানুষের জীবন—একটি destination সম্পর্কে এগুলো জানা ভ্রমণকে আরও অর্থপূর্ণ করে।",
        "Weather, local culture, environmental sensitivity, transport, and the lives of the people who live there — knowing these makes a journey more meaningful.",
      ),
    },
  ];

  return (
    <section className="angon-container angon-section">
      <div className="grid gap-4 md:grid-cols-2">
        {notes.map((note, index) => (
          <Reveal key={note.label} delay={index * 80}>
            <article className="angon-card h-full">
              <span className="angon-archive-label">{note.label}</span>

              <h2 className="angon-card-title mt-4">{note.title}</h2>

              <p className="angon-card-copy">{note.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
