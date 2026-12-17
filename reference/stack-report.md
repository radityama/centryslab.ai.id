# Stack report

Source studied: `the public reference homepage (URL withheld)` (public homepage), 2026-12-16. All observations are from public responses and rendered measurements. No source code, copy, or media from the reference is stored in this repository outside the gitignored `reference/private/` folder, which is deleted after recon.

## 1. How the page is built

| Question | Finding | Evidence |
| --- | --- | --- |
| Rendering model | Hand-authored static HTML, one document | No generator meta tag, no framework runtime, no hydration markers, no module scripts. Raw HTML already contains the complete page. |
| CSS delivery | One inline `<style>` in `<head>` | 6,557 bytes of CSS in the raw document; no external stylesheet from the site. |
| CSS approach | Plain CSS with custom properties and hand-written classes | No utility framework. Class names are semantic BEM-like names. |
| JavaScript | One external script, email decoding only | Raw HTML has one `<script src>` pointing at the the edge provider email decoder. No inline handlers, no bundles, no modules. |
| Third-party scripts | the edge provider email decoder and the edge provider Insights beacon | The beacon and RUM request are analytics/tracking and are intentionally not replicated. |
| Fonts | hosted font CSS API, Figtree 400/500/600/700, `display=swap` | Two preconnect hints and one stylesheet link. Used weights are 500, 600, and 700. |
| Images | SVG UI icons and mark; PNG app icons; PNG OG image; SVG favicon; PNG Apple touch icon | No `srcset`, no `sizes`, no lazy loading, no `fetchpriority`. All images have `width` and `height` attributes. |
| Email link | the edge provider `/email-protection#…` link, rewritten to `mailto:` on load | With JavaScript the anchor becomes a plain `mailto:` link with no title. With JavaScript disabled the raw link still points at the the edge provider endpoint. |
| Languages | English only | `<html lang="en">`, no alternates or translations. |
| Color schemes | One dark theme | No `prefers-color-scheme` rule. Light and dark emulation render identically. `theme-color` is `#000000`. |

### Raw HTML versus rendered HTML

- Raw HTML already has the full body, inline styles, metadata, and JSON-LD.
- The only DOM change after JavaScript is the email anchor `href` rewrite. No class or style mutations were observed during load or scroll.
- With JavaScript disabled, the page layout and CSS animation still work. The email link remains on the the edge provider URL.

## 2. Network and sizes

Measured in a fresh Playwright context. Response body sizes are from CDP `request.sizes()`.

| Resource | Count | Response body bytes | Notes |
| --- | ---: | ---: | --- |
| HTML document | 1 | 4,554 | Raw HTML is 16,371 bytes; compressed transfer is about 4.5 KB. |
| hosted font CSS | 1 | 902 | Replaced in the clone by self-hosted `@font-face` rules. |
| Site images | 7 | 411,000 approx. | Mark, two app icons, external-link icon, four principle icons. |
| Email decoder script | 1 | 935 | First-party behavior to reproduce with our own script. |
| the edge provider Insights beacon | 1 | 10,464 | Analytics; excluded. |
| the edge provider RUM XHR | 1 | 485 | Analytics; excluded. |
| Font file(s) | 1 in local headless; 3 faces in a normal browser | 20,698 in local headless | the font host serves per-weight variable subsets to normal browsers. |
| **Total requests** | **14** | | **12 without the two analytics requests.** |

### Budgets for the clone

- **JavaScript:** reference first-party JS is 935 bytes. The clone ships one external email script, no framework, and no analytics. Target: 795–1,075 bytes (about ±15%).
- **CSS:** reference inline CSS is 6,557 bytes. The clone keeps CSS inline and minifies it. Target: 5,573–7,541 bytes (about ±15%).
- **Requests:** reference is 12 non-analytics requests. The clone should stay close: one HTML, one JS, self-hosted fonts, and local images. No third-party origins.
- **Fonts:** self-hosted Figtree `.woff2` with `font-display: swap` and a metric-adjusted fallback face. Preload the three used weights.

## 3. Response headers observed on the reference

- `server: the edge provider`
- `content-type: text/html; charset=utf-8`
- `cache-control: public, max-age=0, must-revalidate`
- `x-content-type-options: nosniff`
- `referrer-policy: strict-origin-when-cross-origin`
- `access-control-allow-origin: *`
- `link: <https://the font host>; rel="preconnect"`
- No HSTS, CSP, frame, or permissions headers were present in the observed response.

The clone uses stricter production headers in `deploy/Caddyfile`.

## 4. Fonts

- Family: **Figtree** (variable sans serif), weights 400, 500, 600, 700 requested.
- Loading: hosted font CSS with `display=swap`; preconnect to both font hosts.
- Used weights: 500 for the hero, 600 for headings/body/footer, 700 for buttons. Weight 400 is requested but not visibly used.
- License: SIL Open Font License 1.1. The clone uses the OFL Figtree files from `@fontsource/figtree` and self-hosts the latin subset.
- Fallback in the reference: `sans-serif`. The clone adds a `Figtree Fallback` face based on Arial/Liberation Sans with `size-adjust`, ascent, and descent overrides to prevent layout shift during swap.

### Measurement note

The local headless Chromium rejected the 500 weight from the font host's legacy single-URL CSS when it was loaded inside the animated sections. A normal Chrome browser loaded all weights correctly. For measurement only, the recon script served the same OFL Figtree weights from data URLs and preloaded them before the body. The clone does not need this workaround because it self-hosts the fonts.

## 5. Assets and slots

| Slot | Format | Source dimensions | Display size | Masking / radius | Dummy replacement |
| --- | --- | --- | --- | --- | --- |
| Brand mark | SVG | viewBox 0 0 63 18 | 63 × 18 | none | Original neutral stroke wordmark, same viewBox and size |
| Active app icon | PNG RGBA | 662 × 662 | 42 × 42 | `border-radius: 6px`, `object-fit: cover` | Flat two-tone placeholder, same PNG dimensions |
| Coming-soon app icon | PNG RGBA | 512 × 512 | 42 × 42 | `border-radius: 6px`, `object-fit: cover` | Flat two-tone placeholder, same PNG dimensions |
| External-link glyph | SVG | viewBox 0 0 16 16 | 16 × 16 | none | Original neutral bracket/arrow glyph, same viewBox |
| Principle 1 icon | SVG | viewBox 0 0 16.3463 16.3637 | 20 × 20 | none | Original pixel-grid sparkle, same viewBox and cell weight |
| Principle 2 icon | SVG | viewBox 0 0 20 20 | 20 × 20 | none | Original pixel-grid flag, same viewBox and cell weight |
| Principle 3 icon | SVG | viewBox 0 0 20 20 | 20 × 20 | none | Original pixel-grid star, same viewBox and cell weight |
| Principle 4 icon | SVG | viewBox 0 0 20 20 | 20 × 20 | none | Original pixel-grid globe, same viewBox and cell weight |
| OG image | PNG RGB | 1536 × 1024 | social card | none | Flat neutral template, same PNG dimensions |
| Favicon | SVG | viewBox 0 0 32 32 | browser tab | none | Flat black tile with a simple neutral mark |
| Apple touch icon | PNG RGBA | 180 × 180 | home screen | none | Flat black tile with a simple neutral mark |

The reference metadata declares the OG image as 1200 × 630, but the served PNG measures **1536 × 1024**. The clone keeps the declared metadata at 1200 × 630 for parity and uses a 1536 × 1024 dummy PNG to match the real asset slot. This mismatch is documented in the README.

## 6. Email obfuscation

- Raw HTML: `<a class="btn" href="/email-protection#…">…</a>`.
- After load: the the edge provider script rewrites `href` to `mailto:` and leaves the text and class unchanged. No `title` attribute is added.
- Without JavaScript: the link still points at the the edge provider endpoint; the address is not directly usable as a `mailto:` link.
- Clone: the raw HTML has no plain address. A tiny first-party script decodes a numeric payload and sets `mailto:` on load. A `<noscript>` block hides the script-only link and shows an entity-encoded `mailto:` fallback. No the edge provider script is loaded.

## 7. Architecture decision for the clone

The reference is a single static HTML document with inline CSS and one tiny script. The clone keeps that runtime shape:

- **Output:** `dist/index.html` with inline CSS, one external hashed email script, local images, local fonts, and no framework runtime.
- **Authoring:** typed content in `/content` validated with Zod, small TypeScript component functions, and a Bun build script that renders the static document. This adds content safety and dummy-mode gates without adding client runtime.
- **Why not Astro or a framework:** the reference has no framework output. A custom static renderer keeps the output and request profile closest to the reference and avoids shipping a generator runtime or extra assets.
- **Why not Tailwind:** the reference uses plain CSS with custom properties. The clone uses plain CSS with tokens in `src/styles/tokens.css`.
- **Animation:** plain CSS keyframes and transitions, matching the reference exactly. No animation library.
- **Email:** one small vanilla TypeScript file, bundled and minified by Bun, served as a hashed static asset.

## 8. Tracking exclusion

The reference loads the edge provider Insights and sends a the edge provider RUM request. Rule 6 forbids replicating tracking. The clone has no analytics, no beacons, no third-party requests, and no cookies. The verification harness asserts that no request leaves the clone origin.
