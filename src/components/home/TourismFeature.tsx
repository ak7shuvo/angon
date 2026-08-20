import SectionHeading from "./SectionHeading";

const places = [
  {
    number: "01",
    title: "সিলেট",
    english: "Sylhet",
    text: "চা-বাগান, নদী, পাহাড় ও মানুষের সংস্কৃতির ভূগোল।",
  },
  {
    number: "02",
    title: "গাজীপুর",
    english: "Gazipur",
    text: "লাল মাটি, বন ও শহরের কাছে হারিয়ে যাওয়া গ্রামীণ পথ।",
  },
  {
    number: "03",
    title: "বাংলার পথ",
    english: "Beyond Places",
    text: "স্থান নয়—স্থানটির সঙ্গে জড়িয়ে থাকা মানুষের গল্প।",
  },
];

export default function TourismFeature() {
  return (
    <section className="angon-feature angon-home-section border-y border-[var(--line)] bg-[var(--paper-dark)]">
      <div className="angon-container py-24 md:py-36">

        <SectionHeading
          eyebrow="Travel differently"
          title="ভ্রমণ মানে শুধু কোথাও যাওয়া নয়"
          description="একটি জায়গার মানুষ, সংস্কৃতি, খাবার, স্মৃতি ও পরিবেশকে বুঝে ভ্রমণ করার গল্প।"
          href="/tourism"
          linkLabel="ভ্রমণ আবিষ্কার করুন"
        />

        <div className="grid gap-3 md:grid-cols-3">
          {places.map((place) => (
            <a
              key={place.number}
              href="/tourism"
              className="group min-h-[400px] border border-[var(--line)] bg-[var(--paper)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth)] md:p-9"
            >
              <div className="flex justify-between">
                <span className="angon-typewriter text-[9px] text-[var(--ink-faded)]">
                  {place.number}
                </span>

                <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--ink-faded)]">
                  {place.english}
                </span>
              </div>

              <div className="mt-32">
                <h3 className="angon-bangla text-4xl">
                  {place.title}
                </h3>

                <div className="mt-5 h-px w-12 bg-[var(--earth)] transition-all duration-500 group-hover:w-20" />

                <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--ink-faded)]">
                  {place.text}
                </p>
              </div>

              <div className="mt-8 text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
                →
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
