import type { SiteContent } from "../../content";
import { escapeHtml } from "../lib/html";

export function renderHero(site: SiteContent): string {
  return `<section class="section section--hero" aria-labelledby="hero-title">
          <div class="cell cell--hero">
            <h1 class="hero" id="hero-title"><span class="hero__muted">${escapeHtml(site.hero.lead.value)}</span><span class="hero__strong">${escapeHtml(site.hero.emphasis.value)}</span></h1>
          </div>
        </section>`;
}
