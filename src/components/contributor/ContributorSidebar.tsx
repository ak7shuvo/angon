import Link from "next/link";

const links = [
  {
    href: "/contributor",
    label: "ড্যাশবোর্ড",
    english: "Dashboard",
  },
  {
    href: "/contributor/profile",
    label: "আমার পরিচয়",
    english: "Profile",
  },
  {
    href: "/contributor/write",
    label: "নতুন লেখা",
    english: "Write",
  },
  {
    href: "/contributor/settings",
    label: "সেটিংস",
    english: "Settings",
  },
];

export default function ContributorSidebar() {
  return (
    <aside className="border-b border-[var(--line)] md:border-b-0 md:border-r">

      <div className="p-6 md:sticky md:top-24 md:p-8">

        <p className="angon-typewriter text-[8px] uppercase tracking-[0.18em] text-[var(--earth)]">
          Contributor Space
        </p>

        <nav className="mt-7 flex gap-2 overflow-x-auto md:block">

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group block min-w-max border border-transparent px-4 py-3 transition hover:border-[var(--line)] md:min-w-0"
            >
              <span className="angon-bangla block text-base">
                {link.label}
              </span>

              <span className="angon-typewriter mt-1 block text-[7px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
                {link.english}
              </span>
            </Link>
          ))}

        </nav>

      </div>

    </aside>
  );
}
