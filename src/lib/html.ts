export function encodeEmailEntities(email: string): string {
  return Array.from(email)
    .map((char) => `&#${char.codePointAt(0)};`)
    .join("");
}

export function encodeEmailPayload(email: string): string {
  return Array.from(email)
    .map((char) => char.codePointAt(0))
    .join(",");
}
