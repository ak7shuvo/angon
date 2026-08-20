import SectionHeading from "./SectionHeading";

const lessons = [
  {
    title: "দোতারা",
    english: "Dotara",
    level: "শুরু থেকে",
    symbol: "দো",
  },
  {
    title: "তবলা",
    english: "Tabla",
    level: "প্রাথমিক পাঠ",
    symbol: "তা",
  },
];

export default function LearningFeature() {
  return (
    <section>
      <div className="angon-feature angon-home-section angon-container py-24 md:py-36">

        <SectionHeading
          eyebrow="Learn by doing"
          title="যে সুর শোনা যায়, সে সুর শেখাও যায়"
          description="ঐতিহ্যবাহী বাদ্যযন্ত্রকে শুধু জাদুঘরে নয়—হাতে, কানে ও অনুশীলনের মধ্যে বাঁচিয়ে রাখার পাঠ।"
          href="/learn"
          linkLabel="শেখার ঘর"
        />

        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson, index) => (
            <a
              key={lesson.title}
              href="/learn"
              className="group relative min-h-[330px] overflow-hidden border border-[var(--line)] p-7 transition-all duration-500 hover:border-[var(--earth)] md:p-10"
            >
              <div className="absolute right-8 top-8 text-7xl font-serif text-[var(--earth)] opacity-[0.08] transition-all duration-700 group-hover:scale-125 group-hover:opacity-[0.14]">
                {lesson.symbol}
              </div>

              <div className="relative flex h-full flex-col justify-between">
                <div className="flex justify-between">
                  <span className="angon-typewriter text-[9px] text-[var(--ink-faded)]">
                    LESSON 0{index + 1}
                  </span>

                  <span className="angon-typewriter text-[8px] uppercase tracking-[0.15em] text-[var(--earth)]">
                    {lesson.english}
                  </span>
                </div>

                <div>
                  <p className="mb-3 text-xs text-[var(--ink-faded)]">
                    {lesson.level}
                  </p>

                  <h3 className="angon-bangla text-5xl md:text-6xl">
                    {lesson.title}
                  </h3>

                  <div className="mt-6 flex items-center gap-3 text-sm text-[var(--earth)]">
                    <span>পাঠ শুরু করুন</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
