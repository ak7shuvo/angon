# Architecture

## Rendering

Next.js App Router. Pages are server components that export `metadata` and
delegate interactive or language-dependent rendering to a small client child.
This keeps `generateStaticParams`, `generateMetadata` and data loading on the
server while `useLanguage()` runs on the client.

Because the root layout reads the `angon-lang` cookie to decide which language
to server-render, every route is served dynamically. See "Known limitations" in
FINAL_REPORT.md for the locale-prefix alternative.

## Design system

All visual tokens live in `:root` in `src/app/globals.css`:

- `--container`, `--gutter`, `--header-h` for layout
- `--section-y`, `--section-y-lg`, `--block-y` for vertical rhythm
- `--text-display` … `--text-label` for the type scale
- `--paper*`, `--ink*`, `--earth*` for colour
- `--ease`, `--dur`, `--dur-slow` for motion

Pages compose three shells rather than hand-rolling spacing:
`PageHeader`, `SectionIntro`, and the `.angon-section` / `.angon-band`
utilities. Changing rhythm in one place changes it everywhere.

## Internationalisation

`LanguageProvider` holds the current language, persists it to a cookie (for
SSR) and `localStorage` (for durability), and exposes:

- `t(key)` — typed dot-path lookup; an unknown key is a compile error
- `pick(bn, en)` — inline choice without a dictionary entry
- `lang`, `setLang`, `dictionary`

## Authentication

```
UI (forms)  →  AuthProvider  →  AuthAdapter  →  (a real backend)
                                    ↑
                       unconfiguredAuthAdapter (current)
```

Validation lives in `lib/auth/validation.ts` and is presentation-free; error
codes are mapped to localized copy by `useAuthMessages()`.
