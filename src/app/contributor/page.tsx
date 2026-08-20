import Link from "next/link";
import {
  demoContributor,
  demoContributions,
} from "@/data/contributor";
import ContributionRow from "@/components/contributor/ContributionRow";

export default function ContributorDashboard() {
  const drafts = demoContributions.filter(
    (item) => item.status === "draft"
  ).length;

  const review = demoContributions.filter(
    (item) => item.status === "review"
  ).length;

  const published = demoContributions.filter(
    (item) => item.status === "published"
  ).length;

  return (
    <main className="p-6 md:p-12 lg:p-16">

      <header className="flex flex-col justify-between gap-8 border-b border-[var(--line)] pb-10 md:flex-row md:items-end">

        <div>
          <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
            Contributor Dashboard
          </p>

          <h1 className="angon-bangla mt-4 text-4xl md:text-6xl">
            স্বাগতম, {demoContributor.name}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--ink-faded)]">
            এখানে আপনার লেখা, খসড়া ও প্রকাশিত কাজগুলির
            হিসাব থাকিবে। নতুন কোনো গল্প মনে এলে,
            এখান থেকেই তাহা লিখিয়া পাঠাইতে পারেন।
          </p>
        </div>

        <Link
          href="/contributor/write"
          className="angon-button w-fit"
        >
          + নতুন লেখা
        </Link>

      </header>


      <section className="grid border-b border-[var(--line)] sm:grid-cols-3">

        <div className="border-b border-[var(--line)] p-6 sm:border-b-0 sm:border-r">
          <p className="angon-typewriter text-[7px] uppercase tracking-[0.16em] text-[var(--ink-faded)]">
            Drafts
          </p>
          <p className="angon-serif mt-3 text-4xl">
            {drafts}
          </p>
        </div>

        <div className="border-b border-[var(--line)] p-6 sm:border-b-0 sm:border-r">
          <p className="angon-typewriter text-[7px] uppercase tracking-[0.16em] text-[var(--ink-faded)]">
            Under Review
          </p>
          <p className="angon-serif mt-3 text-4xl">
            {review}
          </p>
        </div>

        <div className="p-6">
          <p className="angon-typewriter text-[7px] uppercase tracking-[0.16em] text-[var(--ink-faded)]">
            Published
          </p>
          <p className="angon-serif mt-3 text-4xl">
            {published}
          </p>
        </div>

      </section>


      <section className="pt-12">

        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
              Your Work
            </p>

            <h2 className="angon-bangla mt-3 text-3xl">
              আপনার লেখাগুলি
            </h2>
          </div>
        </div>

        <div className="mt-7">
          {demoContributions.map((item) => (
            <ContributionRow
              key={item.id}
              contribution={item}
            />
          ))}
        </div>

      </section>

    </main>
  );
}
