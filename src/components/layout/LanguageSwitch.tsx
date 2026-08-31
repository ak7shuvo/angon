"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

/**
 * Global বাংলা / English switch. The choice is written to a cookie so the
 * server renders the correct language on the next request, and to
 * localStorage so it survives across sessions.
 */
export default function LanguageSwitch({
  className,
}: {
  className?: string;
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("header.languageAriaLabel")}
      className={cn(
        "angon-typewriter flex items-center gap-0.5 uppercase tracking-[0.1em]",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        lang="bn"
        className={cn(
          "px-2 py-2 transition-colors duration-300",
          lang === "bn"
            ? "text-[var(--earth)]"
            : "text-[var(--ink-muted)] hover:text-[var(--earth)]",
        )}
      >
        বাংলা
      </button>

      <span aria-hidden="true" className="text-[var(--line-strong)]">
        /
      </span>

      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        lang="en"
        className={cn(
          "px-2 py-2 transition-colors duration-300",
          lang === "en"
            ? "text-[var(--earth)]"
            : "text-[var(--ink-muted)] hover:text-[var(--earth)]",
        )}
      >
        EN
      </button>
    </div>
  );
}
