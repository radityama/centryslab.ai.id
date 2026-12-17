const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

/** Numeric character references keep the raw HTML free of a literal email address. */
export function encodeEmailEntities(email: string): string {
  return Array.from(email)
    .map((char) => `&#${char.codePointAt(0)};`)
    .join("");
}

/** The script decodes this payload on load. No plain address is present in the HTML. */
export function encodeEmailPayload(email: string): string {
  return Array.from(email)
    .map((char) => char.codePointAt(0))
    .join(",");
}

export function absoluteUrl(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
