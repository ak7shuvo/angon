# Angon Content Model

## Implemented types

Defined in `src/types/content.ts` and `src/types/editorial.ts`, with data in
`src/data/`:

| Type          | Data file             | Route                              |
| ------------- | --------------------- | ---------------------------------- |
| `Song`        | `data/music.ts`       | `/music/lyrics/[slug]`             |
| `Artist`      | `data/music.ts`       | `/music/artists/[slug]`            |
| `Instrument`  | `data/music.ts`       | `/music/instruments/[slug]`        |
| `Lesson`      | `data/lessons.ts`     | `/learn/[instrument]/[lesson]`     |
| `Article`     | `data/editorial.ts`   | `/journal/[slug]`                  |
| `Place`       | `data/editorial.ts`   | `/tourism/[slug]`                  |
| `Heritage`    | `data/editorial.ts`   | `/heritage/[slug]`                 |
| `Video`       | `data/watch.ts`       | `/watch/[slug]`                    |
| `Documentary` | `data/editorial.ts`   | (no route; overlaps `Video`)       |

Planned but not yet modelled: Festival, Travel Experience, Research as a
distinct type from Article.

## Localisation contract

Translatable fields use `LocalizedText { bn: string; en: string }` or
`LocalizedParagraphs { bn: string[]; en: string[] }`.

**Bangla is the source of truth.** An `en` value that merely repeats the `bn`
value is treated as *absent*, not as a translation — see `hasEnglish()` in
`src/lib/i18n/localize.ts`. English readers then see the original Bangla plus a
`TranslationNotice`.

This matters because several records were migrated by copying Bangla into the
`en` slot. Do not "fill in" `en` fields mechanically; leave them equal to `bn`
until an editor supplies a real translation.

Romanised names (`englishTitle`, `englishName`) are separate from translations
and are shown as secondary labels.

## Known duplication

`Documentary` in `data/editorial.ts` overlaps `Video` in `data/watch.ts`.
`Video` is the one wired to routes. These should be reconciled into a single
type; see FINAL_REPORT.md.
