import type { AppContent } from "../../content";
import { escapeHtml } from "../lib/html";
import { renderStoreButton } from "./StoreButton";

function renderIcon(app: AppContent): string {
  return `<img
                    class="app-icon"
                    src="${app.icon.src}"
                    alt="${escapeHtml(app.icon.alt)}"
                    width="${app.icon.displayWidth}"
                    height="${app.icon.displayHeight}"
                  />`;
}

export function renderAppRow(app: AppContent): string {
  if (app.status === "coming-soon") {
    return `<article class="app-card app-card--row">
                ${renderIcon(app)}
                <div class="app-copy">
                  <p class="app-name">${escapeHtml(app.name.value)}</p>
                  <p class="app-desc">${escapeHtml(app.tagline.value)}</p>
                </div>
              </article>`;
  }

  return `<article class="app-card">
                <div class="app-row">
                  ${renderIcon(app)}
                  <div class="app-copy">
                    <a
                      class="app-name"
                      href="${escapeHtml(app.site.href.value)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      >${escapeHtml(app.name.value)}</a
                    >
                    <p class="app-desc">${escapeHtml(app.tagline.value)}</p>
                  </div>
                </div>
                <div class="btn-row">
                  ${renderStoreButton(app.stores.ios)}
                  ${renderStoreButton(app.stores.android)}
                  <a
                    class="btn btn--icon"
                    href="${escapeHtml(app.site.href.value)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${escapeHtml(app.site.label.value)}"
                  >
                    <img
                      src="/assets/icons/icon-external.svg"
                      alt=""
                      width="16"
                      height="16"
                    />
                  </a>
                </div>
              </article>`;
}
