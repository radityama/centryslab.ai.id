import type { SiteContent } from "../../content";
import { encodeEmailEntities, encodeEmailPayload, escapeHtml } from "../lib/html";

/**
 * Raw HTML has no plain address:
 * - the script-only link carries a numeric payload and href="#";
 * - the <noscript> fallback uses numeric character references in its mailto href.
 * With JavaScript on, the tiny email script rewrites the first link to mailto:.
 */
export function renderEmailLink(site: SiteContent): string {
  const label = escapeHtml(site.contactLabel.value);
  const payload = encodeEmailPayload(site.email.value);
  const fallbackHref = `mailto:${encodeEmailEntities(site.email.value)}`;
  return `<a class="btn email-link" href="#" data-email="${payload}">${label}</a>
            <noscript><a class="btn" href="${fallbackHref}">${label}</a></noscript>`;
}

/** Head-only noscript style: hide the script-only link when JavaScript is off. */
export function renderEmailHeadNoscript(): string {
  return `<noscript><style>.section--header .btn.email-link{display:none}</style></noscript>`;
}
