export default function Hero() {
  return (
    <section className="angon-hero relative min-h-[calc(100vh-1px)] overflow-hidden border-b border-[var(--line)]">

      {/* Background atmosphere */}
      <div className="absolute inset-0">
        <div className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-[var(--earth)] opacity-[0.07] blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-[500px] w-[500px] rounded-full bg-[var(--dust)] opacity-30 blur-3xl" />
      </div>

      <div className="angon-container angon-hero-inner relative flex min-h-[calc(100vh-1px)] flex-col justify-between py-8 md:py-10">

        {/* Top editorial label */}
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 angon-fade">
          <span className="angon-typewriter text-[10px] uppercase text-[var(--ink-faded)] md:text-xs">
            A Digital Cultural Archive
          </span>

          <span className="angon-typewriter text-[10px] text-[var(--ink-faded)] md:text-xs">
            ১৪৩৩ বঙ্গাব্দ
          </span>
        </div>

        {/* Main hero */}
        <div className="grid items-end gap-12 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-24">

          <div className="angon-rise">

            <p className="mb-7 flex items-center gap-3 text-sm text-[var(--earth)]">
              <span className="h-px w-10 bg-[var(--earth)]" />
              বাংলার গান • গল্প • পথ
            </p>

            <h1 className="angon-bangla max-w-5xl text-[clamp(4.5rem,13vw,12rem)] font-medium leading-[0.8] tracking-[-0.055em] text-[var(--ink)]">
              অঙ্গন
            </h1>

            <div className="mt-8 max-w-2xl">
              <p className="angon-serif text-2xl leading-tight text-[var(--ink-soft)] md:text-4xl">
                বাংলার সংস্কৃতি, স্মৃতি ও পথচলার
                <br className="hidden md:block" />
                এক জীবন্ত অঙ্গন।
              </p>
            </div>
          </div>

          {/* Right editorial note */}
          <div className="max-w-md justify-self-end angon-rise [animation-delay:180ms]">

            <div className="border-l border-[var(--earth)] pl-6 md:pl-8">

              <p className="angon-typewriter mb-5 text-[10px] uppercase text-[var(--earth)]">
                About Angon
              </p>

              <p className="text-base leading-[1.9] text-[var(--ink-soft)] md:text-lg">
                গান থেকে গল্প, বাদ্যযন্ত্র থেকে মানুষের
                জীবন, মাটির পথ থেকে ভ্রমণের অভিজ্ঞতা—
                বাংলার অদৃশ্য ও দৃশ্যমান ঐতিহ্যকে
                খুঁজে দেখা, শেখা ও সংরক্ষণের একটি
                ডিজিটাল জায়গা।
              </p>

              <a
                href="#explore"
                className="angon-typewriter mt-8 inline-flex items-center gap-3 text-xs uppercase text-[var(--earth)] transition-transform duration-300 hover:translate-x-2"
              >
                Explore Angon
                <span aria-hidden="true">→</span>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom marker */}
        <div className="flex items-center justify-between border-t border-[var(--line)] pt-4 angon-fade">

          <span className="angon-typewriter text-[10px] uppercase text-[var(--ink-faded)]">
            Music · Heritage · Tourism · Stories
          </span>

          <span className="angon-typewriter text-[10px] text-[var(--ink-faded)]">
            Scroll to explore ↓
          </span>

        </div>

      </div>
    </section>
  );
}
