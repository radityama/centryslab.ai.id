"use client";

import { useEffect, useRef } from "react";

const EVENTS = ["click", "focus", "pointerdown", "touchstart", "keydown", "mousedown"] as const;

function decode(payload: string): string | null {
  const codes = payload.split(",").map((part) => Number(part));
  if (codes.some((code) => !Number.isInteger(code) || code < 1 || code > 0x10ffff)) return null;
  const address = String.fromCodePoint(...codes);
  if (address.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : null;
}

export function EmailAnchor({
  payload,
  label,
  fallbackHref,
}: {
  payload: string;
  label: string;
  fallbackHref: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current;
    if (!link) return;
    const address = decode(payload);
    if (!address) return;

    const href = `mailto:${address}`;
    const apply = () => link.setAttribute("href", href);
    apply();
    for (const event of EVENTS) {
      link.addEventListener(event, apply, { passive: true });
    }
    return () => {
      for (const event of EVENTS) {
        link.removeEventListener(event, apply);
      }
    };
  }, [payload]);

  return (
    <>
      <a
        className="btn email-link"
        // biome-ignore lint/a11y/useValidAnchor: href is replaced with mailto on mount; noscript fallback covers JS-off
        href="#"
        data-email={payload}
        ref={ref}
      >
        {label}
      </a>
      <noscript>
        <a className="btn" href={fallbackHref}>
          {label}
        </a>
      </noscript>
    </>
  );
}
