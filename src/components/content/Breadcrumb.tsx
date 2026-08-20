type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumb({
  items,
}: {
  items: BreadcrumbItem[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="angon-typewriter flex flex-wrap items-center gap-2 text-[8px] uppercase tracking-[0.14em] text-[var(--ink-faded)]"
    >
      <a
        href="/"
        className="transition-colors hover:text-[var(--earth)]"
      >
        Angon
      </a>

      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          <span className="opacity-40">/</span>

          {item.href ? (
            <a
              href={item.href}
              className="transition-colors hover:text-[var(--earth)]"
            >
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
