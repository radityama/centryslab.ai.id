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
        <p className="footer__right">
          © {new Date().getFullYear()}
          <svg
            className="footer__flake"
            viewBox="0 0 12 12"
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          >
            <path d="M6 1v10M1.67 3.5l8.66 5M10.33 3.5l-8.66 5" />
            <path d="m4.9 2.1 1.1 1.1 1.1-1.1M4.9 9.9 6 8.8l1.1 1.1" />
          </svg>
        </p>
      </div>
    </footer>
  );
}
