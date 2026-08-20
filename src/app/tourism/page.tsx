import Breadcrumb from "@/components/content/Breadcrumb";
import PlaceCard from "@/components/tourism/PlaceCard";
import { places } from "@/data/editorial";

export default function TourismPage() {
  return (
    <main className="angon-editorial-page">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb items={[{ label: "পর্যটন" }]} />

        <div className="mt-14 max-w-5xl">
          <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Travel · Place · People
          </p>

          <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
            পথের গল্প
          </h1>

          <p className="angon-serif mt-7 max-w-3xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            কোনো জায়গায় পৌঁছানোই ভ্রমণের শেষ নয়।
            জায়গাটিকে বোঝাই আসল ভ্রমণ।
          </p>
        </div>

      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-3 md:grid-cols-3">
            {places.map((place) => (
              <PlaceCard key={place.slug} place={place} />
            ))}
          </div>

        </div>
      </section>

      <section className="angon-container py-20 md:py-32">
        <div className="grid gap-10 md:grid-cols-2">

          <div className="border border-[var(--line)] p-8 md:p-12">
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Sustainable Travel
            </p>

            <h2 className="angon-bangla mt-5 text-3xl md:text-4xl">
              কম footprint, বেশি connection
            </h2>

            <p className="mt-6 text-sm leading-8 text-[var(--ink-faded)]">
              স্থানীয় মানুষের কাছ থেকে কেনাকাটা,
              অপ্রয়োজনীয় plastic এড়িয়ে চলা এবং
              sensitive ecosystem-এর প্রতি সম্মান—
              ছোট সিদ্ধান্তগুলোই responsible travel তৈরি করে।
            </p>
          </div>

          <div className="border border-[var(--line)] p-8 md:p-12">
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              Travel Notes
            </p>

            <h2 className="angon-bangla mt-5 text-3xl md:text-4xl">
              যাওয়ার আগে জানুন
            </h2>

            <p className="mt-6 text-sm leading-8 text-[var(--ink-faded)]">
              আবহাওয়া, স্থানীয় সংস্কৃতি, পরিবেশগত সংবেদনশীলতা,
              যাতায়াত এবং স্থানীয় মানুষের জীবন—একটি
              destination সম্পর্কে এগুলো জানা ভ্রমণকে
              আরও অর্থপূর্ণ করে।
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
