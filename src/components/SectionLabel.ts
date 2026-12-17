import type { SiteContent } from "../../content";
import { escapeHtml } from "../lib/html";

export function renderSectionLabel(
  section: SiteContent["appsSection"] | SiteContent["approachSection"],
): string {
  return `<div class="section-head">
              <p class="section-title">
                <span class="section-title__strong">${escapeHtml(section.titleStrong.value)}</span>
                <span class="section-title__muted"><br />${escapeHtml(section.titleMuted.value)}</span>
              </p>
            </div>`;
}
