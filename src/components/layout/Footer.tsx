"use client";

import Link from "next/link";

import { useLanguage, type TranslationKey } from "@/lib/i18n/LanguageProvider";

/** Every href below resolves to a real route. */
const footerGroups: ReadonlyArray<{
  titleKey: TranslationKey;
  links: ReadonlyArray<{ key: TranslationKey; href: string }>;
}> = [
  {
    titleKey: "footer.groupExplore",
    links: [
      { key: "footer.link.music", href: "/music" },
      { key: "footer.link.learn", href: "/learn" },
      { key: "footer.link.watch", href: "/watch" },
      { key: "footer.link.explore", href: "/explore" },
    ],
  },
  {
    titleKey: "footer.groupDiscover",
    links: [
      { key: "footer.link.tourism", href: "/tourism" },
      { key: "footer.link.heritage", href: "/heritage" },
      { key: "footer.link.journal", href: "/journal" },
    ],
  },
  {
    titleKey: "footer.groupAngon",
    links: [
      { key: "footer.link.about", href: "/about" },
      { key: "footer.link.contribution", href: "/contribution" },
      { key: "footer.link.contact", href: "/contact" },
      { key: "footer.link.login", href: "/login" },
    ],
  },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="angon-band mt-auto">
      <div className="angon-container angon-section">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)] lg:gap-10">
          {/* Brand statement */}
          <div className="max-w-lg">
            <p className="angon-bangla text-4xl tracking-[-0.05em] md:text-5xl">
              {t("brand.name")}
            </p>

            <p className="angon-serif mt-5 max-w-md text-xl leading-relaxed text-[var(--ink-soft)]">
              {t("footer.brandDescriptionLine1")}
              <br />
              {t("footer.brandDescriptionLine2")}
            </p>

            <p className="angon-typewriter mt-8 uppercase leading-[1.9] tracking-[0.13em] text-[var(--ink-muted)]">
              {t("footer.brandSubtitleLine1")}
              <br />
              {t("footer.brandSubtitleLine2")}
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.titleKey} aria-label={t(group.titleKey)}>
              <p className="angon-archive-label mb-4">{t(group.titleKey)}</p>

              <ul className="flex flex-col items-start gap-0.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="angon-link text-[0.95rem] text-[var(--ink-soft)] hover:text-[var(--earth)]"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <hr className="angon-rule my-12 md:my-16" />

        <div className="angon-typewriter flex flex-col gap-3 uppercase tracking-[0.14em] text-[var(--ink-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {t("brand.name")}
          </p>

          <p>{t("footer.tagline")}</p>

          <p>{t("footer.country")}</p>
        </div>
      </div>
    </footer>
  );
}
