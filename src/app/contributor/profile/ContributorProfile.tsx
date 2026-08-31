"use client";

import Link from "next/link";

import { demoContributions, demoContributor } from "@/data/contributor";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function ContributorProfile() {
  const { t } = useLanguage();

  const published = demoContributions.filter(
    (item) => item.status === "published",
  );

  return (
    <main className="py-8 md:py-12 md:pl-10">
      <header>
        <p className="angon-archive-label">{t("account.profile")}</p>

        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          <span
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)]"
          >
            <span className="angon-bangla text-2xl">
              {demoContributor.initials}
            </span>
          </span>

          <div>
            <h1 className="angon-h2">{demoContributor.name}</h1>

            <p className="angon-typewriter mt-2 uppercase tracking-[0.14em] text-[var(--earth)]">
              {demoContributor.role}
            </p>

            <p className="mt-1 text-[0.95rem] text-[var(--ink-muted)]">
              {demoContributor.location}
            </p>
          </div>
        </div>
      </header>

      <p className="angon-notice mt-8" role="note">
        {t("account.demoNotice")}
      </p>

      <hr className="angon-rule my-10" />

      <p className="angon-serif max-w-[52ch] text-xl leading-[1.7] text-[var(--ink-soft)]">
        {demoContributor.bio}
      </p>

      <section className="mt-12">
        <h2 className="angon-h3">{t("account.published")}</h2>

        <div className="mt-6 border-t border-[var(--line)]">
          {published.length === 0 ? (
            <p className="angon-body py-6">{t("account.noPublished")}</p>
          ) : (
            published.map((item) => (
              <Link
                key={item.id}
                href={`/contributor/write?id=${item.id}`}
                className="group block border-b border-[var(--line)] py-5"
              >
                <h3 className="angon-bangla inline-block text-xl transition-transform duration-300 group-hover:translate-x-2">
                  {item.title}
                </h3>
              </Link>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
