import type { SiteContent } from "../../content";
import { escapeHtml } from "../lib/html";
import { renderEmailLink } from "./EmailLink";

export function renderHeader(site: SiteContent): string {
  const mark = site.brand.mark;
  return `<header class="section section--header">
          <div class="cell cell--header">
            <img
              class="mark"
              src="${mark.src}"
              alt="${escapeHtml(mark.alt)}"
              width="${mark.displayWidth}"
              height="${mark.displayHeight}"
            />
            ${renderEmailLink(site)}
          </div>
        </header>`;
}
