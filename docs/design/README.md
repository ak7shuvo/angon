# Angon Design Direction

## Visual language

Printed paper, red earth, archival editorial. Warm and typography-led, with
motion used sparingly. The Bangla serif carries the voice; the typewriter face
is reserved for archival metadata, not decoration.

## Tokens

All tokens are CSS custom properties declared in `:root` in
`src/app/globals.css`. Nothing should hardcode a colour, size or spacing value
that a token already covers.

### Colour

| Token                              | Use                          |
| ---------------------------------- | ---------------------------- |
| `--paper`, `--paper-light/dark`     | Page and band backgrounds    |
| `--ink`, `--ink-soft/faded/muted`   | Text, in descending emphasis |
| `--earth`, `--earth-dark/light`     | Accent, links, active states |
| `--line`, `--line-strong`           | Hairlines and borders        |
| `--ok`, `--warn`, `--danger`        | Status only                  |

### Type scale

`--text-display` → `--text-h1` → `--text-h2` → `--text-h3` → `--text-lead`
→ `--text-body-lg` → `--text-body` → `--text-small` → `--text-label`

All are fluid `clamp()` values. `--text-label` is 11px — the floor for legible
tracked uppercase text. Never go below it.

### Rhythm

`--section-y`, `--section-y-lg`, `--block-y`, `--gutter`, `--container`,
`--header-h`. Use `.angon-section` / `.angon-section-lg` rather than ad-hoc
padding utilities.

## Composition rules

- One page opener: `PageHeader`. One section opener: `SectionIntro`.
- Alternate `.angon-band` against plain paper to separate sections.
- `.angon-grid` for ruled, table-like grids; `.angon-grid-loose` for separated cards.
- Archival labels encode real information (category, region, count). If a label
  would only decorate a heading, leave it out.

## Motion

- One orchestrated entrance per page load (the hero).
- Everything else is a quiet `Reveal` on scroll, staggered at 55–80ms.
- All motion is disabled under `prefers-reduced-motion: reduce`.

## Accessibility floor

Visible focus on every interactive element, 48px minimum touch target,
semantic headings, labelled form fields, and `lang` attributes on Bangla text
inside English pages.
