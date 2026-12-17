import type { SiteContent } from "../../content";
import { escapeHtml } from "../lib/html";

export function renderFooter(site: SiteContent): string {
  return `<footer class="section section--footer">
          <div class="cell cell--footer">
            <p class="footer__left">
              ${escapeHtml(site.footerLine.value)}<br />${escapeHtml(site.legalName.value)}
            </p>
            <p class="footer__right">© ${site.copyright.year}</p>
          </div>
        </footer>`;
}
