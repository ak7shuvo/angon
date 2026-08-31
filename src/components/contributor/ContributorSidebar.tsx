"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useLanguage, type TranslationKey } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

const links: ReadonlyArray<{ href: string; key: TranslationKey }> = [
  { href: "/contributor", key: "account.dashboard" },
  { href: "/contributor/profile", key: "account.profile" },
  { href: "/contributor/write", key: "account.write" },
  { href: "/contributor/settings", key: "account.settings" },
];

export default function ContributorSidebar() {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <aside className="border-b border-[var(--line)] md:border-b-0 md:border-r">
      <div className="py-6 md:sticky md:top-[calc(var(--header-h)+1.5rem)] md:pr-8">
        <p className="angon-archive-label">{t("account.contributorSpace")}</p>

        <nav className="mt-6 flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 border-l-2 px-4 py-3 text-[0.95rem] transition-colors md:shrink",
                  active
                    ? "border-[var(--earth)] text-[var(--earth)]"
                    : "border-transparent text-[var(--ink-soft)] hover:border-[var(--line-strong)] hover:text-[var(--earth)]",
                )}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
