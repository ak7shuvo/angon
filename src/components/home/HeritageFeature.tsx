export default function HeritageFeature() {
  return (
    <section className="angon-feature angon-home-section relative overflow-hidden">
      <div className="angon-container py-24 md:py-40">

        <div className="grid gap-14 md:grid-cols-[0.75fr_1.25fr] md:items-center">

          <div>
            <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
              Intangible Heritage
            </p>

            <h2 className="angon-bangla text-4xl leading-[1.4] md:text-6xl">
              যা হাতে ধরা যায় না,
              <br />
              তবু হারিয়ে গেলে
              <br />
              সবকিছু বদলে যায়।
            </h2>
          </div>

          <div className="border-l border-[var(--line)] pl-7 md:pl-14">

            <p className="angon-serif text-2xl leading-relaxed text-[var(--ink-soft)] md:text-4xl">
              গান, ভাষা, উৎসব, আচার,
              গল্প, কারিগরি জ্ঞান—
              মানুষের জীবনযাপনের ভিতর
              লুকিয়ে থাকা ঐতিহ্য।
            </p>

            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--ink-faded)]">
              Angon এই অদৃশ্য সাংস্কৃতিক সম্পদকে
              নথিবদ্ধ করতে চায়—মানুষ, স্থান, গান,
              বাদ্যযন্ত্র ও স্মৃতির পারস্পরিক সম্পর্কের
              ভিতর দিয়ে।
            </p>

            <a
              href="/heritage"
              className="angon-typewriter mt-8 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.15em] text-[var(--earth)]"
            >
              Explore Heritage
              <span>→</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
