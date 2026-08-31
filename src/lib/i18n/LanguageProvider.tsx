"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { bn, en, type Dictionary } from "./dictionary";

export type Lang = "bn" | "en";

const COOKIE_NAME = "angon-lang";
const STORAGE_KEY = "angon-lang";
const MAX_AGE = 60 * 60 * 24 * 365;

const dictionaries: Record<Lang, Dictionary> = { bn, en };

/**
 * Dot-paths that actually exist in the dictionary, e.g. "common.readMore".
 * Typing these means a mistyped key is a build error rather than a raw string
 * leaking into the interface.
 */
type LeafPaths<T> = {
  [K in keyof T & string]: T[K] extends readonly unknown[]
    ? never
    : T[K] extends string
      ? K
      : T[K] extends object
        ? `${K}.${LeafPaths<T[K]>}`
        : never;
}[keyof T & string];

export type TranslationKey = LeafPaths<Dictionary>;

function isLang(value: unknown): value is Lang {
  return value === "bn" || value === "en";
}

function readCookieLang(): Lang | null {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`),
  );
  const value = match ? decodeURIComponent(match[1]) : null;

  return isLang(value) ? value : null;
}

function persistLang(lang: Lang) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    // The cookie below is the authoritative store for SSR anyway.
  }

  document.cookie = `${COOKIE_NAME}=${lang}; path=/; max-age=${MAX_AGE}; SameSite=Lax`;
}

function resolvePath(source: Dictionary, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (acc, key) =>
        acc && typeof acc === "object"
          ? (acc as Record<string, unknown>)[key]
          : undefined,
      source,
    );
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Look up a dictionary string by dot-path, e.g. t("nav.music"). */
  t: (key: TranslationKey) => string;
  /** Pick between two inline values without adding a dictionary entry. */
  pick: <T>(banglaValue: T, englishValue: T) => T;
  /** Raw dictionary for non-string values such as header.suggestedTerms. */
  dictionary: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang = "bn",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // Reconcile with the client-side preference when it differs from the
  // cookie the server rendered with.
  useEffect(() => {
    let stored: Lang | null = null;

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      stored = isLang(raw) ? raw : null;
    } catch {
      stored = null;
    }

    const resolved = stored ?? readCookieLang();

    if (resolved && resolved !== initialLang) {
      setLangState(resolved);
    }
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    persistLang(next);
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const dictionary = dictionaries[lang];

    const t = (key: TranslationKey): string => {
      const result = resolvePath(dictionary, key);

      if (typeof result === "string") return result;

      if (process.env.NODE_ENV !== "production") {
        console.warn(`[angon:i18n] missing dictionary key "${key}"`);
      }

      // Fall back to Bangla rather than showing the raw key to a reader.
      const fallback = resolvePath(bn, key);
      return typeof fallback === "string" ? fallback : "";
    };

    return {
      lang,
      setLang,
      t,
      pick: <T,>(banglaValue: T, englishValue: T) =>
        lang === "en" ? englishValue : banglaValue,
      dictionary,
    };
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);

  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return ctx;
}
