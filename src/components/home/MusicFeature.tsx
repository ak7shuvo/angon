import SectionHeading from "./SectionHeading";

const songs = [
  {
    title: "ভাটিয়ালি",
    region: "নদী ও নৌকার গান",
    description:
      "নদী, মাঝি ও দীর্ঘ যাত্রার সঙ্গে জন্ম নেওয়া এক গভীর লোকসংগীতের ধারা।",
  },
  {
    title: "বাউল",
    region: "মনের মানুষের সন্ধান",
    description:
      "দেহ, মন, মানুষ ও আত্মঅনুসন্ধানের সহজ অথচ গভীর দর্শনের গান।",
  },
  {
    title: "ভাওয়াইয়া",
    region: "উত্তরের মাটির সুর",
    description:
      "উত্তর বাংলার জীবন, বিরহ ও মানুষের অনুভূতির সঙ্গে জড়িয়ে থাকা গান।",
  },
];

export default function MusicFeature() {
  return (
    <section className="angon-feature angon-home-section border-y border-[var(--line)] bg-[var(--paper-dark)]">
      <div className="angon-container py-24 md:py-36">

        <SectionHeading
          eyebrow="From the musical archive"
          title="মাটির কাছ থেকে উঠে আসা সুর"
          description="বাংলার লোকসংগীত শুধু গান নয়—এগুলো মানুষের জীবন, নদী, শ্রম, প্রেম, বিচ্ছেদ ও বিশ্বাসের স্মৃতি।"
          href="/music"
          linkLabel="সংগীত আর্কাইভ"
        />

        <div className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {songs.map((song, index) => (
            <a
              key={song.title}
              href="/music"
              className="group relative min-h-[380px] bg-[var(--paper)] p-7 transition-colors duration-500 hover:bg-[var(--paper-light)] md:p-9"
            >
              <div className="flex items-start justify-between">
                <span className="angon-typewriter text-[9px] text-[var(--ink-faded)]">
                  0{index + 1}
                </span>

                <span className="angon-typewriter text-[8px] uppercase tracking-[0.14em] text-[var(--earth)]">
                  Folk Music
                </span>
              </div>

              <div className="absolute left-7 right-7 top-1/2 h-px bg-[var(--line)] md:left-9 md:right-9" />

              <div className="absolute bottom-7 left-7 right-7 md:bottom-9 md:left-9 md:right-9">
                <p className="mb-2 text-xs text-[var(--earth)]">
                  {song.region}
                </p>

                <h3 className="angon-bangla text-4xl tracking-[-0.025em]">
                  {song.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--ink-faded)]">
                  {song.description}
                </p>

                <span className="mt-5 inline-block text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
