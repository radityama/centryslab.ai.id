import type { SiteContent } from "../../content";
import { encodeEmailEntities, encodeEmailPayload } from "../lib/html";
import { EmailAnchor } from "./EmailAnchor";

export function EmailLink({ site }: { site: SiteContent }) {
  return (
    <EmailAnchor
      payload={encodeEmailPayload(site.email)}
      label={site.contactLabel}
      fallbackHref={`mailto:${encodeEmailEntities(site.email)}`}
    />
  );
}
