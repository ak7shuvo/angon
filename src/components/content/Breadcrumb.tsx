import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="angon-breadcrumb"
    >
      <Link href="/">অঙ্গন</Link>

      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          <span aria-hidden="true" className="text-[var(--earth)]">
            /
          </span>

          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span className="angon-breadcrumb-current">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
