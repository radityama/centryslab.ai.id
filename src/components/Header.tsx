import type { SiteContent } from "../../content";
import { EmailLink } from "./EmailLink";

export function Header({ site }: { site: SiteContent }) {
  const mark = site.brand.mark;
  return (
    <header className="section section--header">
      <div className="cell cell--header">
        <img
          className="mark"
          src={mark.src}
          alt={mark.alt}
          width={mark.width}
          height={mark.height}
        />
        <EmailLink site={site} />
      </div>
    </header>
  );
}
