/**
 * First-party replacement for the reference's email decoder.
 * The raw HTML carries only a numeric payload; this script writes the mailto:
 * href on load and re-applies it on interaction. No network request is made.
 */
const decode = (payload: string): string | null => {
  const codes = payload.split(",").map((part) => Number(part));
  if (codes.some((code) => !Number.isInteger(code) || code < 1 || code > 0x10ffff)) return null;
  const address = String.fromCodePoint(...codes);
  if (address.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : null;
};

const wire = (link: HTMLAnchorElement): void => {
  const payload = link.getAttribute("data-email");
  const address = payload ? decode(payload) : null;
  if (!address) return;
  const href = `mailto:${address}`;
  const apply = (): void => {
    link.setAttribute("href", href);
  };
  apply();
  for (const event of ["click", "focus", "pointerdown", "touchstart", "keydown", "mousedown"]) {
    link.addEventListener(event, apply, { passive: true });
  }
};

let ready = false;

const init = (): void => {
  if (ready) return;
  ready = true;
  const links = document.querySelectorAll<HTMLAnchorElement>("a.email-link[data-email]");
  for (const link of links) {
    try {
      wire(link);
    } catch (error) {
      console.warn("Email link could not be decoded.", error);
    }
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}

window.addEventListener("pageshow", init);
