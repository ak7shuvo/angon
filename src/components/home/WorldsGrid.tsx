"use client";

import Link from "next/link";

import { worlds } from "@/data/home";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localizeText } from "@/lib/i18n/localize";
import Reveal from "@/components/ui/Reveal";

/**
 * The seven cultural worlds of Angon. The first is given twice the space
 * because music is the archive's centre of gravity, not for decoration.
 */
export default function WorldsGrid({
  counts,
}: {
  counts: Partial<Record<string, string>>;
}) {
  const { lang } = useLanguage();

  return (
    <div className="angon-grid angon-grid-4">
      {worlds.map((world, index) => (
        <Reveal
          key={world.slug}
          delay={index * 55}
          className={world.feature ? "md:col-span-2 md:row-span-2" : undefined}
        >
          <Link
            href={world.href}
            className="group relative flex h-full min-h-[220px] flex-col justify-between bg-[var(--paper)] p-6 transition-colors duration-300 hover:bg-[var(--paper-light)] md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {world.countKey ? counts[world.countKey] : ""}
              </span>
            </div>

            <div>
              <h3
                className={
                  world.feature
                    ? "angon-bangla text-4xl md:text-6xl"
                    : "angon-bangla text-3xl"
                }
              >
                {localizeText(lang, world.name)}
              </h3>

              <p className="angon-card-copy">
                {localizeText(lang, world.description)}
              </p>

              <span className="angon-link mt-5">
                {localizeText(lang, world.name)}
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
