import type { Lang } from "./LanguageProvider";
import type { LocalizedParagraphs, LocalizedText } from "@/types/content";

/**
 * True when a genuine English rendering exists.
 *
 * Several content records were migrated by copying the Bangla value into the
 * `en` slot. That is a placeholder, not a translation, so it is treated as
 * "no English available" — English readers get the original Bangla plus an
 * honest note rather than text pretending to be translated.
 */
export function hasEnglish(value: { bn: string; en?: string | null }): boolean {
  const en = value.en?.trim();
  return Boolean(en) && en !== value.bn.trim();
}

export function hasEnglishParagraphs(value: LocalizedParagraphs): boolean {
  if (!value.en?.length) return false;
  if (value.en.length !== value.bn.length) return true;
  return value.en.some((para, i) => para.trim() !== value.bn[i]?.trim());
}

/** Resolve a localized string, falling back to Bangla when untranslated. */
export function localizeText(lang: Lang, value: LocalizedText): string {
  return lang === "en" && hasEnglish(value) ? value.en : value.bn;
}

/** Resolve localized paragraphs, falling back to Bangla when untranslated. */
export function localizeParagraphs(
  lang: Lang,
  value: LocalizedParagraphs,
): string[] {
  return lang === "en" && hasEnglishParagraphs(value) ? value.en : value.bn;
}

/**
 * Overloaded helper for both shapes in the codebase:
 *   localize(lang, { bn, en })
 *   localize(lang, "বাংলা", "English")
 */
export function localize(lang: Lang, value: LocalizedText): string;
export function localize(
  lang: Lang,
  value: string,
  englishValue?: string | null,
): string;
export function localize(
  lang: Lang,
  value: LocalizedText | string,
  englishValue?: string | null,
): string {
  if (typeof value === "string") {
    return lang === "en" && hasEnglish({ bn: value, en: englishValue })
      ? (englishValue as string)
      : value;
  }

  return localizeText(lang, value);
}

/**
 * Pick a secondary (romanised / cross-language) title to show under a heading,
 * skipping it when it would merely repeat the primary title.
 */
export function secondaryLabel(
  primary: string,
  candidate: string | undefined,
): string | undefined {
  if (!candidate) return undefined;
  return candidate.trim() === primary.trim() ? undefined : candidate;
}
