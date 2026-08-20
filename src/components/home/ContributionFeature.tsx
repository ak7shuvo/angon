export default function ContributionFeature() {
  return (
    <section>
      <div className="angon-feature angon-home-section angon-container py-24 md:py-40">

        <div className="border-y border-[var(--line)] py-16 md:py-24">

          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">

            <div className="max-w-3xl">
              <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
                Keep the memory alive
              </p>

              <h2 className="angon-bangla text-4xl leading-[1.4] md:text-6xl">
                আপনার জানা কোনো গল্প
                <br />
                হয়তো কারও অজানা।
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--ink-faded)] md:text-lg">
                কোনো গান, গল্প, ভ্রমণের অভিজ্ঞতা, শিল্পী,
                বাদ্যযন্ত্র বা সাংস্কৃতিক তথ্য আমাদের সঙ্গে
                ভাগ করে নিন।
              </p>
            </div>

            <a
              href="/contribute"
              className="group inline-flex items-center gap-4 border border-[var(--ink)] px-6 py-4 transition-all duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              <span className="angon-typewriter text-[9px] uppercase tracking-[0.15em]">
                Contribute
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
