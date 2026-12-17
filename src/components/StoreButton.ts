import type { z } from "zod";
import type { storeLinkSchema } from "../../content/schema";
import { escapeHtml } from "../lib/html";

export function renderStoreButton(store: z.infer<typeof storeLinkSchema>): string {
  return `<a
                    class="btn"
                    href="${escapeHtml(store.href.value)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    >${escapeHtml(store.label.value)}</a
                  >`;
}
