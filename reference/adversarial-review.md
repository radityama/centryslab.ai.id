# Adversarial review

This review tries to break the clone and the delivery rules. It is written without reproducing any original copy, names, links, or media.

## Checks and outcomes

| Area | Attack or failure mode | Mitigation / observed result |
| --- | --- | --- |
| Dummy gate | Build production with dummy fields present | `bun run build` exits non-zero with `Production build blocked` before touching the output directory. |
| Dummy gate | Bypass with `ALLOW_DUMMY=1` or `NODE_ENV=production` | Only the exact string `ALLOW_DUMMY=true` enables staging. `ALLOW_DUMMY=1` still fails. |
| Staging exposure | Search engines index the dummy staging site | Staging output sets `meta robots` to `noindex, nofollow`, adds `<!-- DUMMY CONTENT -->`, removes `sitemap.xml`, and removes the `Sitemap:` line from `robots.txt`. |
| Content leak | Plain email address in raw HTML, JSON-LD, or script | Raw HTML has only a numeric `data-email` payload. JSON-LD omits email. The script contains no `@`, URL, `fetch`, `eval`, `innerHTML`, or `document.write`. |
| No-JavaScript users | Hidden or unusable contact link | `<noscript>` hides the script-only anchor and shows an entity-encoded `mailto:` fallback. |
| Payload tampering | Invalid numeric payload crashes or injects markup | The script validates integer code points, length, and email shape before using `setAttribute("href", ...)`. It never writes markup. |
| Third-party | Analytics, fonts, or scripts contact another origin | Runtime requests are same-origin only. Self-hosted fonts and local assets remove Google Fonts requests. The two analytics/tracking requests from the reference were deliberately not replicated. No cookies, local storage, or session storage are used. |
| Inline injection | Inline scripts or event handlers in output | CSP uses `script-src 'self'`; output has one external script, one inline style, no inline handlers, and no `javascript:` URLs. |
| Path traversal | `/..%2f..%2fpackage.json` | The static server resolves and normalizes paths, rejects escapes, and returns 404. |
| Header hygiene | Missing or weak security headers | Preview server and Caddyfile send CSP, nosniff, frame deny, referrer policy, permissions policy, COOP, CORP, and no `X-Powered-By`/`Server` banner. |
| Caching | Stale HTML or mutable hashed assets | HTML revalidates; hashed assets are immutable for one year; stable assets use one day; 404 and `/healthz` use `no-store`. |
| Clickjacking / framing | Page embedded in another site | `frame-ancestors 'none'` and `X-Frame-Options: DENY`. |
| Focus visibility | Keyboard users lose focus indicator | Default focus-visible outline is preserved and verified with a Tab key check. No global outline reset exists. |
| Reduced motion | Load animation plays for motion-sensitive users | `prefers-reduced-motion: reduce` removes the load animation and shows sections immediately; hover color transitions remain. |
| Hidden content | Hidden text or unlabeled controls | No hidden text outside `<noscript>`; all images have `alt` attributes (decorative images use empty alt); all links have text or `aria-label`; axe checks WCAG 2.1 A/AA. |
| Layout break | Horizontal overflow or text wrapping at narrow widths | Verified at 390, 768, 1024, 1440, 1920, and 2560px. No horizontal overflow; line counts match the numeric baseline at every width. |
| Visual drift | Text changes hide layout shifts | Masked visual diff masks text and image boxes so color, borders, cards, spacing, and centering are compared directly. |
| Reference media leak | Original assets accidentally copied into `dist/` or source | Asset hashes are compared against the private reference list; source/build scan checks for original names, copy, links, and asset hashes. The private recon folder is gitignored and deleted before delivery. |
| Social image mismatch | Metadata claims 1200×630 while the PNG is 1536×1024 | This mirrors the measured reference slot and is documented in README.md and reference/stack-report.md. Replace the PNG and metadata together when real artwork is ready. |
| Docker / CI | Container or webhook path untested locally | Docker is not installed in this VM and no Dokploy credentials were available. Dockerfile, Caddyfile, compose file, and workflow are present and checked for required directives, but the image build, compose up, and staging deploy were not executed here. |

## Residual risks

1. **Staging deployment:** the Dokploy webhook payload shape must match the owner's Dokploy app configuration. Confirm the webhook accepts the JSON fields `image`, `environment`, and `rollback` before relying on automated rollback.
2. **Brotli:** Caddy's standard build compresses with zstd and gzip, not brotli. Add brotli at an edge proxy only if required.
3. **Reference footer color:** footer text uses a low-contrast gray from the reference palette. If axe or a formal accessibility audit flags it, changing the color would break token parity; the tradeoff is documented here.
4. **OG image dimensions:** intentional mismatch described above.
5. **Production content:** the production build remains blocked until every dummy field is replaced and marked `dummy: false`.
