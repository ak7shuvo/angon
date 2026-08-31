# Angon — Final Report

## 1. What changed

The project was treated as one integrated codebase. The architecture
(Next.js 16 App Router + React 19 + TypeScript 7 + Tailwind 4) was kept
exactly as it was; no framework was swapped and no dependency was changed.

Three things drove the work, in this order:

**Fixing what was broken.** The audit turned up eight dead internal
destinations and one visible bug, not just cosmetic weakness:

| Problem | Where | Fix |
| --- | --- | --- |
| `/stories` 404 | Header nav, footer | Nav points to `/journal`; permanent redirect added |
| `/stories/[slug]` 404 | `ArticleCard` — **every journal article was unreachable** | New `/journal/[slug]` reader; redirect from old path |
| `/journal/[slug]` 404 | Journal index list | Same route now exists |
| `/tourism/[slug]` 404 | `PlaceCard` | New place detail route |
| `/learn/[instrument]/[lesson]` 404 | `LessonCard` | New lesson detail route |
| `/explore` 404 | Footer | New unified archive index |
| `/contact` 404 | Footer | New page (no fake form) |
| `/documentaries/[slug]` 404 | Unused `DocumentaryCard` | Component deleted; redirect added |
| Literal `common.readMore` rendered on screen | 3 card components | Key added; **all keys are now type-checked** |

An automated link audit now reports **0 broken internal links** across every
`href` in the codebase.

**Making the bilingual system real.** The provider and cookie persistence were
sound but only the header and footer used them. The dictionary grew from ~60 to
~300 entries and now covers navigation, the homepage, every section page, forms,
account screens, empty states and error pages.

**Building what was missing.** Authentication UI and architecture, `/profile`,
`/settings`, PWA manifest and icons, sitemap, robots, per-page metadata, and a
consistent design system.

### A content-integrity issue worth your attention

In `src/data/editorial.ts`, the `en` fields had been filled with **verbatim
copies of the Bangla**. English readers were being served Bangla presented as
though it were a translation, while genuine English titles sat unused in
adjacent `englishTitle` fields.

Rather than machine-translate the cultural writing, `hasEnglish()` now treats
`en === bn` as *no translation available*. English readers get the real English
title plus the original Bangla body and an honest notice. Verified end to end:

- `/journal/ganer-bhetor-manush` in English → real English title, Bangla body, notice shown
- `/music/lyrics/khachar-bhitor-ochin-pakhi` in English → genuine translation, **no** notice

No Bangla was altered, shortened or replaced anywhere. The `angon-er-kotha`
essay was moved into a data structure by extracting the strings
programmatically from the original JSX, so the text is byte-identical.

## 2. Files and folders significantly changed

**Rewritten**
- `src/app/globals.css` — 3,182 → ~900 lines
- `src/app/layout.tsx`, `page.tsx`, `error.tsx`, `not-found.tsx`, `loading.tsx`
- `src/components/layout/*` — Header, Footer, LanguageSwitch
- All card components (music, editorial, tourism, learning, watch)
- All section pages and detail views
- `src/lib/i18n/*`
- Contributor area

**New**
- `src/lib/auth/` — `types.ts`, `adapter.ts`, `AuthProvider.tsx`, `validation.ts`, `useAuthMessages.ts`
- `src/lib/fonts.ts`, `site.ts`, `utils/cn.ts`
- `src/components/ui/` — `Reveal`, `Field`, `PasswordField`, `PageSkeleton`
- `src/components/layout/` — `PageHeader`, `SectionIntro`, `SkipLink`
- `src/components/content/TranslationNotice.tsx`, `ArchiveCounts.tsx`
- `src/components/auth/` — `AuthShell`, `LoginForm`, `RegisterForm`, `ForgotPasswordForm`, `SignedOutState`
- `src/data/home.ts`
- Routes: `/explore`, `/journal/[slug]`, `/tourism/[slug]`, `/learn/[instrument]/[lesson]`, `/contact`, `/login`, `/register`, `/forgot-password`, `/profile`, `/settings`
- `src/app/manifest.ts`, `sitemap.ts`, `robots.ts`
- `public/icons/` + `public/favicon.ico`

**Deleted** (dead code, verified unreferenced)
- `src/data/editorial.ts.bak`, `src/lib/i18n/getLocalizedField.ts`
- `DocumentaryCard`, `ArticleMeta`, `ArchiveIntro`, `ArchiveLabel`, `ArchiveIndex`, `SectionHeading`
- `StoriesFeature` and the other hardcoded homepage feature components
- 23 empty scaffold directories, including `src/app/stories/[slug]` — the
  never-built route that article links pointed at
- Unused type fields (`englishExcerpt`, `englishBody`, `englishDescription`,
  `englishShortBio`), the unused `statusLabels` export and `toggleLang`

## 3. UI/UX improvements

- **One design system.** Container 1440px → 1280px; a single fluid type scale
  and one vertical rhythm replace the previous mix of `py-16`/`py-20`/`py-24`/
  `py-36` and card heights of 230/310/330/360/380px.
- **Legibility.** Archival labels were set at 7–9px; the floor is now 11px
  (`--text-label`). Body text moved to a `ch`-based measure.
- **Consistency.** `PageHeader` and `SectionIntro` mean every page opens the
  same way. Previously each page hand-rolled its own heading block, so h1 sizes
  ranged from `text-4xl md:text-5xl` to `text-5xl md:text-8xl`.
- **Homepage.** Rebuilt around the seven cultural worlds. The Stories and
  Journal panels previously listed six invented headlines linking to a dead
  route; they now render real articles. Counts are derived from the archive, so
  they cannot drift.
- **Restraint.** Reduced the "→" appended to every link (replaced with an
  underline that draws in) and dropped decorative `01/02/03` numbering where the
  content was not a sequence, keeping it for lessons and indexes where it is.

## 4. Animation improvements

- Page-load entrance on the hero — a single orchestrated moment.
- `Reveal` component: `IntersectionObserver`, one-shot, staggered 55–80ms.
  Content renders **visible** and is only hidden after mount, so it never
  disappears when JavaScript fails.
- Staggered mobile menu, hover states, click-to-load video.
- `prefers-reduced-motion: reduce` disables all of it, including the reveal
  hidden state. No new dependency — CSS plus one small component.

## 5. Bilingual implementation

- Shared components + dictionary + provider. No duplicated per-language pages.
- **Typed keys**: `t()` accepts only real dictionary paths. A typo is now a
  build error — verified by deliberately breaking a key and seeing
  `TS2345: Argument of type '"brand.doesNotExist"' is not assignable to
  parameter of type 'TranslationKey'`. This is the class of bug that put
  `common.readMore` on screen.
- `pick(bn, en)` for one-off inline strings.
- Persists to cookie (so SSR renders the right language) and `localStorage`,
  with try/catch for blocked-storage cases. Verified: `Cookie: angon-lang=en`
  returns `<html lang="en">` with English content server-side.
- Cultural content is never machine-translated; see §1.

## 6. Authentication implementation

Logic is fully isolated from presentation:

```
Forms → AuthProvider → AuthAdapter → (a real backend)
                            ↑
              unconfiguredAuthAdapter (current)
```

- `/login`, `/register`, `/forgot-password`, plus `/profile` and `/settings`.
- Validation, error states, loading states, disabled states, password
  visibility toggle, remember-me, accessible error wiring (`aria-invalid`,
  `aria-describedby`, `role="alert"`).
- **No fake authentication.** The shipped adapter fails every call with
  `not_configured`. There are no hardcoded users, passwords or tokens, and the
  UI can never imply someone is signed in. Every auth screen states plainly
  that no server is connected.
- To connect a real provider: implement `AuthAdapter`, return it from
  `getAuthAdapter()`. No UI changes needed.
- Client-side validation is commented as *not* a security control.

The same honesty was applied elsewhere: the contributor dashboard labels its
sample data as sample data, "Submit for review" stays disabled, contributor
settings explains what cannot be saved yet, and `/contact` ships no form
because messages would go nowhere.

## 7. PWA readiness

- `manifest.webmanifest` via `src/app/manifest.ts` — name, id, scope,
  standalone display, theme/background colours, categories, shortcuts.
- Icons at 192/512 plus a **maskable** 512 with correct safe-area inset, an
  Apple touch icon, and a favicon.
- `viewport` export with `viewportFit: "cover"`, theme colour, `colorScheme`.
- `100svh` and `overflow-x: hidden` for mobile correctness.

**Offline is not claimed.** No service worker is registered, and the manifest
and README both say so. The architecture is compatible with adding one.

## 8. Dependency changes

**None.** `package.json` dependencies and devDependencies are byte-identical to
what you supplied.

Two notes:

- `clsx` and `tailwind-merge` were already declared but **never imported**
  anywhere. Rather than remove them, they are now genuinely used by
  `src/lib/utils/cn.ts`.
- The broken `"lint": "next lint"` script was **removed**. `next lint` was
  removed in Next 16 and the script errored with *"Invalid project directory
  provided, no such directory: .../lint"*. I attempted to replace it with
  ESLint 9 + `eslint-config-next@16.3.1`, but that fails on this project:
  `typescript-eslint does not support TS 7.0`. Since downgrading a working
  TypeScript would be worse, I uninstalled ESLint and left the project with
  none. See §12 for the follow-up.

## 9. Typecheck result

```
$ npm run typecheck
> tsc --noEmit
```

**Passes with no errors.** No `@ts-ignore`, no `@ts-expect-error`, no disabled
strictness anywhere in the project.

## 10. Build result

```
$ npm run build
✓ Compiled successfully
✓ Generating static pages (56/56)
37 routes
```

**One caveat you should know about.** In my sandbox, `npm run build` fails at
the very end with `Failed to fetch Cormorant Garamond from Google Fonts` —
the environment blocks `fonts.googleapis.com`. This is a network restriction,
not a defect: **the original project you sent fails identically here.**

To verify the build genuinely passes, I temporarily swapped `next/font/google`
for `next/font/local` with a stand-in font file and ran the full build, which
completed successfully — all 37 routes, 56 static pages, TypeScript clean. I
then started the production server and confirmed:

- `/`, `/explore`, `/music`, `/journal`, `/login`, `/tourism/ratargul`,
  `/journal/ganer-bhetor-manush`, `/learn/dotara/dotara-first-steps`,
  `/manifest.webmanifest`, `/robots.txt` → all **200**
- `/stories`, `/stories/[slug]`, `/documentaries` → **308** to correct targets
- unknown path → **404**
- zero raw translation keys in rendered HTML
- English SSR via cookie working
- translation-notice logic correct on both paths

The stand-in font and its directory were **removed** afterwards;
`src/lib/fonts.ts` ships with `next/font/google` exactly as intended. Running
`npm run build` on any machine with normal network access will complete.

## 11. Known limitations

1. **Every route renders dynamically (`ƒ`).** The root layout reads the
   `angon-lang` cookie to server-render the right language, which opts the whole
   tree out of static generation. This was true of the original code too. The
   fix is locale-prefixed routes (`/bn/...`, `/en/...`), which is a routing
   change worth doing deliberately rather than folding into this pass.
2. **Most content-rendering components are client components**, because
   `useLanguage()` is a client hook. Server pages handle data, metadata and
   `generateStaticParams`, so the boundary is as low as it can go without the
   locale-routing change above.
3. **No ESLint** — blocked by the TS 7 incompatibility described in §8.
4. **English translations are incomplete by design.** Article bodies, place
   descriptions and heritage descriptions remain Bangla-only with a notice.
   Filling these needs an editor, not a model.
5. **No images.** The archive ships no photography; sourcing and licensing is
   outstanding. Layouts accept imagery without structural change.
6. **App icons are a placeholder** — a drawn dotara mark. No Bengali-capable
   font was available in my environment to render the অ wordmark. Replace with
   properly typeset artwork before launch.
7. **`Documentary` and `Video` types overlap.** `Video` is the one wired to
   routes; `Documentary` is now unused by any page.
8. **Lesson pages have no teaching material** — structure and navigation only,
   and the page says so.
9. **Search is non-functional.** The overlay is presentation only; suggested
   terms are no longer rendered as buttons, since they did nothing.
10. **Contributor drafts are `localStorage`-only** and are lost if browser data
    is cleared. The UI states this.

## 12. Recommended next steps

**First**
1. Connect an auth backend by implementing `AuthAdapter` (NextAuth, Supabase,
   Clerk or a custom API). Everything else is already wired.
2. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment — metadata,
   sitemap and OG URLs depend on it.
3. Replace the placeholder app icons.

**Soon**
4. Decide on locale routing (`/bn`, `/en`) to recover static generation and
   give each language a distinct, shareable, indexable URL.
5. Add ESLint once `typescript-eslint` supports TS 7
   ([issue #10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940)),
   or pin TypeScript 6 in a separate lint step.
6. Commission English translations for the article bodies. The notice component
   disappears automatically as real translations land.
7. Implement search — the archive is small enough that a client-side index over
   `src/data/*` would work well.

**Later**
8. Move content from `src/data/*.ts` to MDX or a CMS as the archive grows.
9. Reconcile `Documentary` with `Video`.
10. Add a service worker once there is something worth caching, then the
    offline claim can be made honestly.
11. Source and license photography.
12. Add tests — no test framework is configured.
