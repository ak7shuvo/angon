import SectionHeading from "./SectionHeading";

const stories = [
  {
    date: "Story 01",
    title: "একটি গ্রামের গানের ভিতর দিয়ে",
    category: "Field Notes",
  },
  {
    date: "Story 02",
    title: "নদী যেখানে পথ, নৌকা যেখানে ঘর",
    category: "Travel Writing",
  },
  {
    date: "Story 03",
    title: "শেষ বিকেলের দোতারার সুর",
    category: "Memory",
  },
];

export default function StoriesFeature() {
  return (
    <section>
      <div className="angon-feature angon-home-section angon-container py-24 md:py-36">

        <SectionHeading
          eyebrow="Writing & memory"
          title="গল্পেরও একটি ভূগোল আছে"
          description="মানুষ ও জায়গাকে শুধু তথ্য দিয়ে নয়, গল্পের ভিতর দিয়ে চিনে নেওয়া।"
          href="/stories"
          linkLabel="সব গল্প"
        />

        <div className="divide-y border-y border-[var(--line)]">
          {stories.map((story) => (
            <a
              key={story.date}
              href="/stories"
              className="group grid gap-5 py-8 transition-all duration-300 md:grid-cols-[130px_1fr_150px] md:items-center"
            >
              <span className="angon-typewriter text-[9px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
                {story.date}
              </span>

              <h3 className="angon-bangla text-2xl transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                {story.title}
              </h3>

              <span className="flex items-center justify-between text-xs text-[var(--ink-faded)]">
                {story.category}
                <span className="text-[var(--earth)]">↗</span>
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
