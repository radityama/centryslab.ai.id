# Content guide

All visible copy, links, and media references live in this folder. `schema.ts` defines the Zod schema; `site.ts`, `apps.ts`, and `principles.ts` hold the values; `index.ts` validates and exports them.

## Dummy flags and the build gate

- Every field that still needs real content is marked `{ value: "...", dummy: true }` (or `{ src: "...", dummy: true }` for assets).
- `bun run content:check` validates the schema, lists every dummy leaf field, and exits non-zero unless `ALLOW_DUMMY=true`.
- `bun run build` refuses to build while any dummy field remains. `ALLOW_DUMMY=true bun run build` produces staging output with `<!-- DUMMY CONTENT -->`, `noindex, nofollow`, and no sitemap.
- Replace every dummy field before a public production build. Change `dummy` to `false` only when the field holds real content.

## Sizing rules

Dummy copy is matched to the reference layout:

- Character count within ±3% and word count within ±2 for each field.
- Hero headline: 3 lines at every breakpoint. At 390px the muted lead wraps before its last word; at 360px and wider the emphasis starts on the second line. Keep the trailing space in `hero.lead`.
- Section titles: 2 lines at every width. The muted span starts with `<br />`.
- App tagline: 1 line at 390px, 34 characters and 6 words in the current baseline. Keep the active app name to 11 characters and the coming-soon app name to 8 characters so the row copy does not wrap.
- Principle labels: one word plus a period (7, 8, 11, and 7 characters). Bodies: 4 lines at 390px for cards 1, 2, and 4, and 3 lines for card 3; all bodies are 3 lines at 768px and wider. Row heights stay equal because cards 1 and 2 each reach 4 lines and card 4 reaches 4 lines in the second row.
- Footer: left block has 2 lines at all widths (12 words); right block has 1 line. Keep `footerLine` and `legalName` close to their current lengths.
- Email is fixed to `you@example.com` by the brief and is exempt from length matching. It is never placed in raw HTML; the build encodes it as the numeric `data-email` payload.

`bun run content:fit` verifies these targets, line counts, overflow, and icon display slots against `reference/verify-baseline.json`.

## Fields to replace

| Area              | Fields                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Site and metadata | `site.siteUrl`, `companyName`, `title`, `description`, `shortDescription`, `legalName`, `email`, `contactLabel` |
| Hero              | `hero.lead`, `hero.emphasis`                                                                                    |
| Lists             | `appsSection`, `approachSection` titles                                                                         |
| Apps              | Each app's name, tagline, icon, site link and label, store links, and status-specific fields                    |
| Principles        | Four labels, bodies, and icons                                                                                  |
| Footer            | `footerLine` and `copyright.year`                                                                               |
| Brand media       | `brand.mark`, `favicon`, `appleTouchIcon`, `ogImage`, and `ogImageSource` paths and dimensions                  |

When replacing an app icon, keep the 42×42 display size, 6px radius, and square source artwork. When replacing the brand mark, keep the 63×18 display box or update the dimensions and baseline together.

## Assets

Assets live in `public/assets`. The build fingerprints files under `assets/fonts/`, `assets/app-icons/`, and `assets/icons/`, plus the generated email script. Favicon, Apple touch icon, and OG image keep stable paths. Regenerate dummy assets with `bun run assets:generate`; the script overwrites the existing dummy files.
