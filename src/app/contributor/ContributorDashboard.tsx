"use client";

import Link from "next/link";

import { demoContributions, demoContributor } from "@/data/contributor";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import ContributionRow from "@/components/contributor/ContributionRow";

/**
 * The contributor dashboard.
 *
 * There is no backend yet, so the entries below are clearly labelled sample
 * data rather than being presented as someone's real work.
 */
export default function ContributorDashboard() {
  const { t, pick } = useLanguage();

  const count = (status: string) =>
    demoContributions.filter((item) => item.status === status).length;

  const stats = [
    { label: t("account.drafts"), value: count("draft") },
    { label: t("account.underReview"), value: count("review") },
    { label: t("account.published"), value: count("published") },
  ];

  return (
    <main className="py-8 md:py-12 md:pl-10">
      <header className="flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 md:flex-row md:items-end">
        <div>
          <p className="angon-archive-label">{t("account.dashboard")}</p>

          <h1 className="angon-h2 mt-4">
            {pick("স্বাগতম", "Welcome")}, {demoContributor.name}
          </h1>
        </div>

        <Link href="/contributor/write" className="angon-button w-fit">
          {t("account.write")}
        </Link>
      </header>

      <p className="angon-notice mt-8" role="note">
        {t("account.demoNotice")}
      </p>

      <section className="mt-8 grid border-y border-[var(--line)] sm:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`py-6 ${index < 2 ? "sm:border-r sm:border-[var(--line)] sm:pr-6" : ""} ${index > 0 ? "sm:pl-6" : ""}`}
          >
            <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {stat.label}
            </p>

            <p className="angon-serif mt-2 text-4xl">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="angon-h3">{t("account.yourWork")}</h2>

        <div className="mt-6">
          {demoContributions.map((item) => (
            <ContributionRow key={item.id} contribution={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
