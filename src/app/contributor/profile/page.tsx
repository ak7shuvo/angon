import Link from "next/link";
import {
  demoContributor,
  demoContributions,
} from "@/data/contributor";

export default function ContributorProfile() {
  const published = demoContributions.filter(
    (item) => item.status === "published"
  );

  return (
    <main className="p-6 md:p-12 lg:p-16">

      <div className="max-w-4xl">

        <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
          Contributor Profile
        </p>

        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center">

          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper-dark)]">
            <span className="angon-bangla text-3xl">
              {demoContributor.initials}
            </span>
          </div>

          <div>
            <h1 className="angon-bangla text-4xl md:text-5xl">
              {demoContributor.name}
            </h1>

            <p className="angon-typewriter mt-3 text-[8px] uppercase tracking-[0.14em] text-[var(--earth)]">
              {demoContributor.role}
            </p>

            <p className="mt-2 text-sm text-[var(--ink-faded)]">
              {demoContributor.location}
            </p>
          </div>

        </div>


        <div className="my-12 angon-rule" />

        <div className="max-w-2xl">

          <p className="angon-serif text-xl leading-9 text-[var(--ink-soft)] md:text-2xl md:leading-10">
            {demoContributor.bio}
          </p>

          <p className="angon-typewriter mt-8 text-[7px] uppercase tracking-[0.15em] text-[var(--ink-faded)]">
            Contributor since {demoContributor.joined}
          </p>

        </div>


        <section className="mt-16">

          <p className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
            Published Works
          </p>

          <div className="mt-5 border-t border-[var(--line)]">

            {published.length === 0 ? (
              <p className="py-8 text-sm text-[var(--ink-faded)]">
                এখনও কোনো লেখা প্রকাশিত হয়নি।
              </p>
            ) : (
              published.map((item) => (
                <Link
                  key={item.id}
                  href={`/contributor/write?id=${item.id}`}
                  className="block border-b border-[var(--line)] py-6 transition hover:pl-3"
                >
                  <h2 className="angon-bangla text-xl">
                    {item.title}
                  </h2>
                </Link>
              ))
            )}

          </div>

        </section>

      </div>

    </main>
  );
}
