import type { Metadata } from "next";
import Link from "next/link";
import { content } from "../content";

// Next.js injects the noindex robots tag automatically for 404 pages.
export const metadata: Metadata = {
  title: `Page not found — ${content.site.companyName}`,
};

export default function NotFound() {
  return (
    <main className="page">
      <div className="rail">
        <section className="section section--hero">
          <div className="cell cell--hero not-found">
            <h1 className="hero">
              <span className="hero__strong">Page not found.</span>
            </h1>
            <p className="not-found__body">
              The page you are looking for does not exist or has moved.
            </p>
            <Link className="btn" href="/">
              Back to home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
