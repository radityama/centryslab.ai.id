import type { SiteContent } from "../../content";

export function Hero({ site }: { site: SiteContent }) {
  return (
    <section className="section section--hero" aria-labelledby="hero-title">
      <div className="cell cell--hero">
        <h1 className="hero" id="hero-title">
          <span className="hero__muted">{site.hero.lead}</span>
          <span className="hero__strong">{site.hero.emphasis}</span>
        </h1>
      </div>
    </section>
  );
}
