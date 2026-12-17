import type { SiteContent } from "../../content";

export function Footer({ site }: { site: SiteContent }) {
  return (
    <footer className="section section--footer">
      <div className="cell cell--footer">
        <p className="footer__left">
          {site.footerLine}
          <br />
          {site.legalName}
        </p>
        <p className="footer__right">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
