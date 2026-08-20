const categories = [
  {
    number: "01",
    title: "সংগীত",
    english: "Music",
    description: "লোকগান, শিল্পী, গানের কথা ও সুরের ইতিহাস।",
    href: "/music",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    number: "02",
    title: "শেখা",
    english: "Learning",
    description: "দোতারা, তবলা ও ঐতিহ্যবাহী বাদ্যযন্ত্রের পাঠ।",
    href: "/learn",
    className: "",
  },
  {
    number: "03",
    title: "দেখুন",
    english: "Watch",
    description: "ডকুমেন্টারি, সাক্ষাৎকার ও দৃশ্যমান গল্প।",
    href: "/watch",
    className: "",
  },
  {
    number: "04",
    title: "গল্প",
    english: "Stories",
    description: "মানুষ, স্থান ও স্মৃতির লেখা।",
    href: "/stories",
    className: "",
  },
  {
    number: "05",
    title: "ভ্রমণ",
    english: "Tourism",
    description: "স্থান, সংস্কৃতি ও দায়িত্বশীল ভ্রমণের কথা।",
    href: "/tourism",
    className: "",
  },
];

export default function ExploreGrid() {
  return (
    <div className="grid gap-3 md:grid-cols-4 md:grid-rows-2">
      {categories.map((item, index) => (
        <a
          key={item.href}
          href={item.href}
          className={`group relative min-h-[230px] overflow-hidden border border-[var(--line)] bg-[var(--paper-light)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth)] ${item.className}`}
        >
          {/* subtle print-art atmosphere */}
          <div
            className={`absolute -right-16 -top-16 h-48 w-48 rounded-full transition-transform duration-700 group-hover:scale-125 ${
              index === 0
                ? "bg-[var(--earth)] opacity-[0.12]"
                : "bg-[var(--dust)] opacity-25"
            }`}
          />

          <div className="relative flex h-full flex-col justify-between">

            <div className="flex items-start justify-between">
              <span className="angon-typewriter text-[9px] text-[var(--ink-faded)]">
                {item.number}
              </span>

              <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--ink-faded)]">
                {item.english}
              </span>
            </div>

            <div>
              <h3 className="angon-bangla text-3xl text-[var(--ink)] md:text-4xl">
                {item.title}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--ink-faded)]">
                {item.description}
              </p>

              <span className="mt-5 inline-block text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </div>

          </div>
        </a>
      ))}
    </div>
  );
}
