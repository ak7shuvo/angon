# Angon — অঙ্গন

A digital cultural platform for Bangla traditional music, heritage, tourism,
learning, documentary, stories and writing.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript 7 (strict)
- Tailwind CSS 4 (CSS-first, no JS config)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

`npm run dev` and `npm run build` both need network access to
`fonts.googleapis.com`, because typefaces are loaded through `next/font/google`.
If you build in a restricted network, either allow that host or switch
`src/lib/fonts.ts` to `next/font/local` with self-hosted files.

## Scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Development server               |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run typecheck` | `tsc --noEmit` (strict)          |

There is no `lint` script: `next lint` was removed in Next 16, and
`typescript-eslint` does not yet support TypeScript 7. See FINAL_REPORT.md.

## Environment

| Variable               | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, OG tags |

Without it, metadata falls back to `http://localhost:3000`.

## Project layout

```
src/
  app/                  Routes (App Router)
    (auth)/             login · register · forgot-password
    music/ learn/ watch/ journal/ tourism/ heritage/ explore/
    contributor/        Contributor workspace
    manifest.ts         PWA manifest
    sitemap.ts robots.ts
  components/
    layout/             Header, Footer, PageHeader, SectionIntro
    home/               Homepage panels
    ui/                 Reveal, Field, PasswordField, PageSkeleton
    music/ editorial/ tourism/ watch/ learning/ contributor/ auth/
  data/                 Cultural content (the archive)
  lib/
    i18n/               Language provider + dictionary
    auth/               Auth contracts, adapter, validation
    fonts.ts site.ts utils/
```

## Content and translation

Cultural, literary and narrative writing lives in `src/data/*` as
`LocalizedText` (`{ bn, en }`). Bangla is the source of truth. Where no
editorial English translation exists, the original Bangla is shown together
with a notice — content is never machine-translated. See `hasEnglish()` in
`src/lib/i18n/localize.ts`.

Interface strings (navigation, buttons, form labels) live in
`src/lib/i18n/dictionary.ts` and are fully bilingual.

## Authentication

No authentication backend is connected. `src/lib/auth/` defines the contracts
and ships an adapter that refuses every request with `not_configured`, so the
interface can never imply someone is signed in. To connect a real provider,
implement `AuthAdapter` and return it from `getAuthAdapter()`.
