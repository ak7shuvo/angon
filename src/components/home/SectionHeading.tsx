type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "সব দেখুন",
}: SectionHeadingProps) {
  return (
    <div className="angon-home-heading mb-12 flex flex-col gap-7 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="angon-typewriter mb-4 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
          {eyebrow}
        </p>

        <h2 className="angon-bangla text-3xl leading-[1.35] tracking-[-0.025em] md:text-5xl">
          {title}
        </h2>

        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--ink-faded)] md:text-lg">
            {description}
          </p>
        ) : null}
      </div>

      {href ? (
        <a
          href={href}
          className="angon-typewriter group inline-flex shrink-0 items-center gap-3 text-[9px] uppercase tracking-[0.15em] text-[var(--earth)]"
        >
          {linkLabel}

          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </a>
      ) : null}
    </div>
  );
}
