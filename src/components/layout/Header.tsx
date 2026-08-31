"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, UserRound, X } from "lucide-react";

import { useLanguage, type TranslationKey } from "@/lib/i18n/LanguageProvider";
import LanguageSwitch from "./LanguageSwitch";

/**
 * Primary navigation. Every href here resolves to a real route — the previous
 * `/stories` entry pointed at a page that did not exist.
 */
const navItems: ReadonlyArray<{ key: TranslationKey; href: string }> = [
  { key: "nav.explore", href: "/explore" },
  { key: "nav.music", href: "/music" },
  { key: "nav.learn", href: "/learn" },
  { key: "nav.watch", href: "/watch" },
  { key: "nav.journal", href: "/journal" },
  { key: "nav.tourism", href: "/tourism" },
  { key: "nav.heritage", href: "/heritage" },
  { key: "nav.contribution", href: "/contribution" },
  { key: "nav.about", href: "/about" },
];

export default function Header() {
  const { t, dictionary } = useLanguage();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWasOpen = useRef(false);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, []);

  // Close overlays whenever the route changes.
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // Lock body scroll while an overlay covers the page.
  useEffect(() => {
    const locked = menuOpen || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  // Move focus into the search field when it opens, and return it to the
  // trigger when it closes, so keyboard users are never stranded.
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
      searchWasOpen.current = true;
    } else if (searchWasOpen.current) {
      searchButtonRef.current?.focus({ preventScroll: true });
      searchWasOpen.current = false;
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menuOpen) menuButtonRef.current?.focus({ preventScroll: true });
        closeAll();
        return;
      }

      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(
        document.activeElement?.tagName ?? "",
      );

      if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen, closeAll]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]/92 backdrop-blur-xl">
        <div className="angon-container">
          <div className="flex h-[var(--header-h)] items-center justify-between gap-4">
            {/* Brand */}
            <Link
              href="/"
              aria-label={t("brand.homeAriaLabel")}
              className="group flex shrink-0 items-center gap-3"
            >
              <span className="angon-bangla text-[1.7rem] leading-none tracking-[-0.05em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--earth)] md:text-[2rem]">
                {t("brand.name")}
              </span>

              <span className="hidden h-6 w-px bg-[var(--line)] sm:block" />

              <span className="angon-typewriter hidden uppercase leading-tight tracking-[0.16em] text-[var(--ink-muted)] sm:block">
                {t("brand.wordmarkSub1")}
                <br />
                {t("brand.wordmarkSub2")}
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav
              aria-label={t("header.mainNavAriaLabel")}
              className="hidden min-w-0 items-center gap-5 xl:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`group relative py-2 text-[0.9rem] transition-colors duration-300 hover:text-[var(--earth)] ${
                    isActive(item.href)
                      ? "text-[var(--earth)]"
                      : "text-[var(--ink-soft)]"
                  }`}
                >
                  {t(item.key)}

                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-[var(--earth)] transition-all duration-300 ${
                      isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Utilities */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <button
                ref={searchButtonRef}
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={t("header.searchAriaLabel")}
                aria-expanded={searchOpen}
                className="flex h-10 w-10 items-center justify-center text-[var(--ink-soft)] transition-colors hover:text-[var(--earth)]"
              >
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <Link
                href="/login"
                aria-label={t("header.accountAriaLabel")}
                className="flex h-10 w-10 items-center justify-center text-[var(--ink-soft)] transition-colors hover:text-[var(--earth)]"
              >
                <UserRound size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <span className="hidden h-6 w-px bg-[var(--line)] sm:block" />

              <LanguageSwitch />

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={t("header.menuOpenAriaLabel")}
                aria-expanded={menuOpen}
                className="flex h-10 w-10 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--earth)] xl:hidden"
              >
                <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className="angon-overlay z-[100] overflow-y-auto xl:hidden"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
      >
        <div className="angon-container flex min-h-svh flex-col">
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-[var(--line)]">
            <Link
              href="/"
              onClick={closeAll}
              tabIndex={menuOpen ? undefined : -1}
              className="angon-bangla text-[1.7rem] tracking-[-0.05em]"
            >
              {t("brand.name")}
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus({ preventScroll: true });
              }}
              tabIndex={menuOpen ? undefined : -1}
              aria-label={t("header.menuCloseAriaLabel")}
              className="flex h-10 w-10 items-center justify-center"
            >
              <X size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-10 py-8">
            <nav
              className="angon-stagger flex flex-col"
              aria-label={t("header.mobileNavAriaLabel")}
            >
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  tabIndex={menuOpen ? undefined : -1}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  style={{ "--i": index } as React.CSSProperties}
                  className="group border-b border-[var(--line)] py-4"
                >
                  <span
                    className={`angon-bangla inline-block text-2xl transition-transform duration-300 group-hover:translate-x-2 ${
                      isActive(item.href)
                        ? "text-[var(--earth)]"
                        : "text-[var(--ink)]"
                    }`}
                  >
                    {t(item.key)}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-5 border-t border-[var(--line)] pt-6">
              <Link
                href="/login"
                onClick={closeAll}
                tabIndex={menuOpen ? undefined : -1}
                className="angon-button angon-button-block"
              >
                {t("header.signIn")}
              </Link>

              <p className="angon-typewriter uppercase leading-[1.9] tracking-[0.14em] text-[var(--ink-muted)]">
                {t("header.mobileFooterLine1")}
                <br />
                {t("header.mobileFooterLine2")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search overlay */}
      <div
        className="angon-overlay z-[110] overflow-y-auto"
        data-open={searchOpen}
        aria-hidden={!searchOpen}
      >
        <div className="angon-container">
          <div className="flex h-[var(--header-h)] items-center justify-between border-b border-[var(--line)]">
            <span className="angon-archive-label">
              {t("header.searchOverlayEyebrow")}
            </span>

            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              tabIndex={searchOpen ? undefined : -1}
              aria-label={t("header.searchCloseAriaLabel")}
              className="flex h-10 w-10 items-center justify-center"
            >
              <X size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto max-w-4xl py-16 md:py-24">
            <label htmlFor="angon-search" className="angon-label">
              {t("header.searchFieldLabel")}
            </label>

            <div className="mt-4 flex items-center gap-4 border-b-2 border-[var(--ink)] pb-4">
              <Search
                size={24}
                strokeWidth={1.2}
                className="shrink-0 text-[var(--earth)]"
                aria-hidden="true"
              />

              <input
                ref={searchInputRef}
                id="angon-search"
                type="search"
                tabIndex={searchOpen ? undefined : -1}
                placeholder={t("header.searchPlaceholder")}
                className="angon-bangla min-w-0 flex-1 border-0 bg-transparent p-0 text-2xl outline-none placeholder:text-[var(--ink-muted)] md:text-4xl"
              />
            </div>

            <p className="angon-body mt-6 text-[0.95rem]">
              {t("header.searchDescription")}
            </p>

            <div className="mt-12">
              <p className="angon-archive-label">{t("header.suggestedLabel")}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {dictionary.header.suggestedTerms.map((term) => (
                  <span key={term} className="angon-category">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
