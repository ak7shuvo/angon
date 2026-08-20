"use client";

import { useEffect, useState } from "react";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "সংগীত", href: "/music" },
  { label: "শেখা", href: "/learn" },
  { label: "দেখুন", href: "/watch" },
  { label: "গল্প", href: "/stories" },
  { label: "ভ্রমণ", href: "/tourism" },
  { label: "ঐতিহ্য", href: "/heritage" },
  { label: "জার্নাল", href: "/journal" },
  { label: "অবদান", href: "/contribution" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }

      if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(
          document.activeElement?.tagName ?? "",
        )
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 relative z-50 border-b border-[var(--line)] bg-[var(--paper)]/92 backdrop-blur-xl">
        <div className="angon-container">
          <div className="flex h-[72px] items-center justify-between md:h-[80px]">

            {/* Brand */}
            <a
              href="/"
              aria-label="অঙ্গন — Home"
              className="group flex items-center gap-3.5 md:gap-4"
            >
              <span className="angon-bangla text-[1.85rem] leading-none tracking-[-0.055em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--earth)] md:text-[2.2rem]">
                অঙ্গন
              </span>

              <span className="hidden h-6 w-px bg-[var(--line)] sm:block" />

              <span className="angon-typewriter hidden text-[9px] uppercase leading-tight tracking-[0.18em] text-[var(--ink-faded)] sm:block">
                Digital
                <br />
                Cultural Archive
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center lg:flex"
            >
              <div className="mr-7 flex items-center gap-5 xl:gap-6">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group relative py-7 text-[13px] font-medium text-[var(--ink-soft)] transition-colors duration-300 hover:text-[var(--earth)]"
                  >
                    {item.label}

                    <span className="absolute bottom-5 left-0 h-px w-0 bg-[var(--earth)] transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>

              <div className="h-6 w-px bg-[var(--line)]" />

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="group ml-5 flex items-center gap-2 text-[var(--ink-soft)] transition-colors duration-300 hover:text-[var(--earth)]"
              >
                <Search
                  size={17}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:scale-110"
                />

                <span className="angon-typewriter text-[9px] uppercase tracking-[0.14em]">
                  Search
                </span>

                <span className="angon-typewriter ml-1 rounded-sm border border-[var(--line)] px-1.5 py-0.5 text-[8px] text-[var(--ink-faded)]">
                  /
                </span>
              </button>
            </nav>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="flex h-10 w-10 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--earth)]"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--earth)]"
              >
                <Menu size={21} strokeWidth={1.5} />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] bg-[var(--paper)] transition-all duration-500 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="angon-container flex min-h-screen flex-col">

          <div className="flex h-[76px] items-center justify-between border-b border-[var(--line)]">

            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="angon-bangla text-[2rem] tracking-[-0.06em]"
            >
              অঙ্গন
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center"
            >
              <X size={22} strokeWidth={1.4} />
            </button>

          </div>

          <div className="flex flex-1 flex-col justify-between py-10">

            <nav className="flex flex-col">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between border-b border-[var(--line)] py-5"
                  style={{
                    transitionDelay: `${index * 35}ms`,
                  }}
                >
                  <span className="angon-bangla text-2xl text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-2">
                    {item.label}
                  </span>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.3}
                    className="text-[var(--earth)] opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>

            <div className="border-t border-[var(--line)] pt-6">
              <p className="angon-typewriter text-[9px] uppercase leading-[1.8] tracking-[0.16em] text-[var(--ink-faded)]">
                Music · Heritage · Tourism
                <br />
                Stories · Learning · Research
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div
        className={`fixed inset-0 z-[110] bg-[var(--paper)] transition-all duration-500 ${
          searchOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="angon-container">

          <div className="flex h-[76px] items-center justify-between border-b border-[var(--line)]">

            <span className="angon-typewriter text-[10px] uppercase tracking-[0.2em] text-[var(--earth)]">
              Search Angon
            </span>

            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="flex h-10 w-10 items-center justify-center"
            >
              <X size={22} strokeWidth={1.4} />
            </button>

          </div>

          <div className="mx-auto max-w-5xl py-20 md:py-32">

            <label
              htmlFor="angon-search"
              className="angon-typewriter mb-5 block text-[9px] uppercase tracking-[0.2em] text-[var(--ink-faded)]"
            >
              Search the archive
            </label>

            <div className="flex items-center border-b-2 border-[var(--ink)] pb-4">

              <Search
                size={25}
                strokeWidth={1.2}
                className="mr-5 text-[var(--earth)]"
              />

              <input
                id="angon-search"
                autoFocus={searchOpen}
                type="search"
                placeholder="কী খুঁজছেন?"
                className="angon-bangla min-w-0 flex-1 bg-transparent text-3xl outline-none placeholder:text-[var(--ink-faded)] md:text-5xl"
              />

              <span className="angon-typewriter hidden text-[9px] uppercase text-[var(--ink-faded)] sm:block">
                Enter
              </span>

            </div>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--ink-faded)]">
              গান, শিল্পী, বাদ্যযন্ত্র, গল্প, ভ্রমণ,
              ঐতিহ্য, গবেষণা অথবা কোনো নির্দিষ্ট জায়গা
              খুঁজে দেখুন।
            </p>

            <div className="mt-16">
              <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
                Suggested
              </p>

              <div className="flex flex-wrap gap-2">
                {["দোতারা", "বাউল", "ভাটিয়ালি", "সিলেট", "লোকগান"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      className="border border-[var(--line)] px-4 py-2 text-sm text-[var(--ink-soft)] transition-colors duration-300 hover:border-[var(--earth)] hover:text-[var(--earth)]"
                    >
                      {term}
                    </button>
                  ),
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
