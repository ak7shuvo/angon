const footerGroups = [
  {
    title: "Explore",
    links: [
      ["সংগীত", "/music"],
      ["শেখা", "/learn"],
      ["দেখুন", "/watch"],
      ["গল্প", "/stories"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["ভ্রমণ", "/tourism"],
      ["ঐতিহ্য", "/heritage"],
      ["জার্নাল", "/journal"],
      ["অনুসন্ধান", "/explore"],
    ],
  },
  {
    title: "Angon",
    links: [
      ["আমাদের কথা", "/about"],
      ["অবদান রাখুন", "/contribution"],
      ["যোগাযোগ", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper-dark)]">

      <div className="angon-container py-20 md:py-28">

        <div className="grid gap-16 md:grid-cols-[1.5fr_1fr] lg:grid-cols-[1.5fr_repeat(3,1fr)]">

          {/* Brand statement */}
          <div className="max-w-lg">

            <p className="angon-bangla text-5xl tracking-[-0.06em] md:text-6xl">
              অঙ্গন
            </p>

            <p className="angon-serif mt-5 max-w-md text-xl leading-relaxed text-[var(--ink-soft)] md:text-2xl">
              বাংলার গান, গল্প, স্মৃতি,
              <br />
              মানুষ ও পথের এক জীবন্ত আর্কাইভ।
            </p>

            <p className="angon-typewriter mt-10 text-[9px] uppercase leading-[1.9] tracking-[0.13em] text-[var(--ink-faded)]">
              A digital cultural archive
              <br />
              for Bengal and beyond.
            </p>

          </div>

          {/* Link groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>

              <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
                {group.title}
              </p>

              <nav className="flex flex-col items-start">
                {group.links.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="group relative py-1.5 text-sm text-[var(--ink-soft)] transition-colors duration-300 hover:text-[var(--earth)]"
                  >
                    {label}

                    <span className="absolute bottom-1 left-0 h-px w-0 bg-[var(--earth)] transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </nav>

            </div>
          ))}

        </div>

        <div className="my-16 angon-rule md:my-24" />

        <div className="flex flex-col gap-5 text-[var(--ink-faded)] md:flex-row md:items-center md:justify-between">

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
            © {new Date().getFullYear()} Angon
          </p>

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
            Built with respect for culture & memory
          </p>

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.14em]">
            বাংলাদেশ
          </p>

        </div>

      </div>
    </footer>
  );
}
