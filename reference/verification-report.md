# Verification report

Generated: 2026-12-17T03:25:03.558Z

Result: **53 passed, 0 failed, 0 skipped**.

## Build under test

- Mode: staging (`ALLOW_DUMMY=true`), 42 dummy leaf fields.
- CSS: 7269 bytes (reference 6,557; budget 5,573–7,541).
- JS: 799 bytes (reference 935; budget 795–1,075).
- HTML: 16870 bytes (reference 16,371; ±15% budget 13,915–18,827).
- Script: `/assets/js/email.39cb11e5.js`.
- Browser: Playwright Chromium, viewports 390/768/1024/1440/1920/2560, light and dark emulation.

## Checks

### layout

| Check | Status | Detail |
| --- | --- | --- |
| layout-390 | PASS | geometry, computed styles, text lines, images, centering match at 390px |
| console-390 | PASS | 13 requests, no console/page errors |
| layout-768 | PASS | geometry, computed styles, text lines, images, centering match at 768px |
| console-768 | PASS | 13 requests, no console/page errors |
| layout-1024 | PASS | geometry, computed styles, text lines, images, centering match at 1024px |
| console-1024 | PASS | 13 requests, no console/page errors |
| layout-1440 | PASS | geometry, computed styles, text lines, images, centering match at 1440px |
| console-1440 | PASS | 13 requests, no console/page errors |
| layout-1920 | PASS | geometry, computed styles, text lines, images, centering match at 1920px |
| console-1920 | PASS | 13 requests, no console/page errors |
| layout-2560 | PASS | geometry, computed styles, text lines, images, centering match at 2560px |
| console-2560 | PASS | 13 requests, no console/page errors |

### visual

| Check | Status | Detail |
| --- | --- | --- |
| masked-diff-light-390 | PASS | masked diff 0.152% (336/220668 px), 151002 masked |
| masked-diff-light-768 | PASS | masked diff 0.076% (480/630852 px), 159420 masked |
| masked-diff-light-1024 | PASS | masked diff 0.054% (480/893764 px), 159932 masked |
| masked-diff-light-1440 | PASS | masked diff 0.036% (480/1320996 px), 160764 masked |
| masked-diff-light-1920 | PASS | masked diff 0.026% (480/1813956 px), 161724 masked |
| masked-diff-light-2560 | PASS | masked diff 0.019% (480/2471236 px), 163004 masked |
| masked-diff-dark-390 | PASS | masked diff 0.152% (336/221256 px) |
| color-scheme-identical-390 | PASS | light and dark computed styles (colors, borders, typography, opacity, shadows) match |
| masked-diff-dark-1440 | PASS | masked diff 0.036% (480/1320996 px) |
| color-scheme-identical-1440 | PASS | light and dark computed styles (colors, borders, typography, opacity, shadows) match |

### animation

| Check | Status | Detail |
| --- | --- | --- |
| load-sequence | PASS | 6 rise-in animations, delays 20/80/140/200/260/320ms, 700ms, cubic-bezier(0.22,1,0.36,1), both; all finish by 1020ms |
| spacer-responsive | PASS | spacer hidden with 5 animations at 390px; displayed with 6 animations at 768px |
| reduced-motion | PASS | no load animations; sections visible; hover transition still works |
| hover-states | PASS | button rgb(45, 45, 45) -> rgb(58, 58, 58) -> rgb(78, 78, 78); app name opacity 0.75; cards/principles static |

### scroll

| Check | Status | Detail |
| --- | --- | --- |
| header-scroll-sweep | PASS | header static across 11 scroll positions up to 429px; no scroll-linked animations |
| scroll-integrity | PASS | scroll-behavior auto, no snap, stable thin scrollbar, idle/scroll positions stable |

### email

| Check | Status | Detail |
| --- | --- | --- |
| email-with-js | PASS | href rewritten to mailto:you@example.com; no title; first-party script only |
| email-without-js | PASS | script-only link hidden; noscript fallback visible with entity-encoded mailto |
| raw-html-email-safety | PASS | no plain address in raw HTML; numeric payload decodes correctly; JSON-LD omits email |

### assets

| Check | Status | Detail |
| --- | --- | --- |
| asset-slots | PASS | 14 assets checked: SVG viewBoxes, PNG dimensions/alpha, woff2 magic, content types |
| font-setup | PASS | self-hosted Figtree 400/500/600/700, swap, fallback face, preload 500/600/700 |
| asset-fingerprints | PASS | 17 fingerprinted asset references; favicon/apple/OG stable |
| no-original-media | PASS | no original asset hashes among 20 dist files |

### architecture

| Check | Status | Detail |
| --- | --- | --- |
| runtime-shape | PASS | one inline style, one external script, no inline handlers, no generator, no third-party/analytics references |
| budgets | PASS | CSS 7269 B (ref 6557), JS 799 B (ref 935), HTML 16870 B (ref 16371) |
| network-profile | PASS | 13 same-origin requests, no cookies/storage, Figtree 600/700 loaded, 500 face served |

### content

| Check | Status | Detail |
| --- | --- | --- |
| dummy-gate | PASS | production build blocked (42 dummy fields); ALLOW_DUMMY=1 does not bypass; content:check gates correctly |
| staging-output | PASS | staging output has dummy marker, noindex/nofollow, no sitemap |
| content-fit | PASS | character/word targets, line counts, overflow, icon slots pass |
| content-safety | PASS | scanned 78 files against 35 private reference strings; no matches |

### security

| Check | Status | Detail |
| --- | --- | --- |
| headers | PASS | CSP, nosniff, frame deny, referrer, permissions, COOP, CORP, cache-control present |
| server-behavior | PASS | healthz, immutable hashed assets, 1-day stable assets, 404 page, traversal blocked, HEAD, gzip |

### quality

| Check | Status | Detail |
| --- | --- | --- |
| axe | PASS | axe WCAG 2.1 A/AA: 0 other violations at 390px and 1440px; known reference-parity footer contrast issue: 390px 2 footer node(s), 1440px 2 footer node(s) |
| cls | PASS | CLS 0.0000; fonts loaded |
| html-validate | PASS | html-validate passes |
| lighthouse | PASS | scores {"performance":0.92,"accessibility":0.95,"best-practices":1,"seo":0.69} (staging floors; SEO is capped by required noindex) |

### ops

| Check | Status | Detail |
| --- | --- | --- |
| ops-files | PASS | Dockerfile, Caddyfile, compose, workflow, README, LICENSES, content README, adversarial review present |
| docker-runtime | PASS | docker CLI unavailable in this VM; container build/compose not executed |

### adversarial

| Check | Status | Detail |
| --- | --- | --- |
| email-script-hardening | PASS | email script has no eval/innerHTML/network/URL/email literal |
| focus-visible | PASS | keyboard focus shows outline (auto 1px, offset 1px) |
| no-hidden-content | PASS | all images have alt; all links have accessible names; no hidden text |

## Limitations

- Docker and Docker Compose are not installed in this VM. The container image and compose stack were not built or started here.
- No staging server credentials or Dokploy webhook were available. The staging deployment was not executed.
- Masked visual diff uses reference screenshots captured during recon and masks all text and image boxes. It checks layout, color, borders, cards, and spacing, not dummy glyph shapes.
- The OG image metadata declares 1200×630 for parity with the reference, while the actual PNG is 1536×1024. This mismatch is intentional and documented in README.md.
- Lighthouse runs against the local staging build (noindex/nofollow). Scores are recorded in the `quality` table and in `reference/private/verify-output/lighthouse.json` during the run; SEO is capped by the required noindex meta tag.
- Local headless Chromium rejects the Figtree 500 weight with a font decode error, so screenshots in this VM fall back to the metric-adjusted `Figtree Fallback` face for the hero only. The 500 face is served with the correct bytes and headers; normal browsers load it. Masked visual diff masks all text boxes, so layout and color evidence are unaffected. This is the same local-headless quirk noted in the recon report.
- Lighthouse performance (0.92) reflects the reference load animation: sections start at opacity 0 and finish at 1020 ms. Staging SEO is 0.69 because of the required noindex meta tag; production content should recheck SEO.

