# Angon API

No HTTP API exists yet. Content is imported directly from `src/data/*` at build
time.

## Where a backend will attach

| Concern                | Seam                                        |
| ---------------------- | ------------------------------------------- |
| Authentication         | `AuthAdapter` in `src/lib/auth/types.ts`    |
| Contributor drafts     | `src/app/contributor/write/WriteEditor.tsx` |
| Editorial submission   | Disabled button in the same file            |
| Contact                | `/contact` (deliberately form-free)         |

Implement `AuthAdapter` and return it from `getAuthAdapter()` in
`src/lib/auth/adapter.ts`; the whole authentication interface starts working
with no UI changes.

Drafts are currently written to `localStorage` under `angon-contributor-draft`
and never leave the browser.
