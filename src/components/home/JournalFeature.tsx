import SectionHeading from "./SectionHeading";

const entries = [
  {
    type: "Research",
    title: "পর্যটন, সংস্কৃতি ও একটি স্থানের স্মৃতি",
    meta: "Field Research · 08 min",
  },
  {
    type: "Essay",
    title: "লোকসংগীত কেন শুধু অতীতের বিষয় নয়",
    meta: "Essay · 06 min",
  },
  {
    type: "Journal",
    title: "টেকসই পর্যটনের আগে আমাদের কী বুঝতে হবে",
    meta: "Journal · 10 min",
  },
];

export default function JournalFeature() {
  return (
    <section className="angon-feature angon-home-section bg-[var(--earth-dark)] text-[var(--paper)]">
      <div className="angon-container py-24 md:py-36">

        <SectionHeading
          eyebrow="Journal & research"
          title="চিন্তারও একটি অঙ্গন দরকার"
          description="সংস্কৃতি, পর্যটন, ঐতিহ্য ও মানুষের জীবন নিয়ে দীর্ঘ লেখা, গবেষণা ও ভাবনা।"
          href="/journal"
          linkLabel="জার্নাল"
        />

        <div className="grid gap-3 md:grid-cols-3">
          {entries.map((entry, index) => (
            <a
              key={entry.title}
              href="/journal"
              className="group border border-white/15 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth-light)] md:p-9"
            >
              <div className="flex items-start justify-between">
                <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth-light)]">
                  {entry.type}
                </span>

                <span className="angon-typewriter text-[8px] text-white/35">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-28">
                <h3 className="angon-bangla text-2xl leading-[1.5] md:text-3xl">
                  {entry.title}
                </h3>

                <div className="mt-8 border-t border-white/15 pt-4">
                  <span className="angon-typewriter text-[8px] uppercase tracking-[0.12em] text-white/45">
                    {entry.meta}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
