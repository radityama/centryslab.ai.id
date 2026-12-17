import type { PrincipleContent } from "../../content";
import { escapeHtml } from "../lib/html";

export function renderPrincipleItem(principle: PrincipleContent): string {
  return `<article class="principle">
                <img
                  class="principle__icon"
                  src="${principle.icon.src}"
                  alt="${escapeHtml(principle.icon.alt)}"
                  width="${principle.icon.displayWidth}"
                  height="${principle.icon.displayHeight}"
                />
                <p class="principle__text">
                  <span class="principle__label">${escapeHtml(principle.label.value)} </span><span class="principle__body">${escapeHtml(principle.body.value)}</span>
                </p>
              </article>`;
}
