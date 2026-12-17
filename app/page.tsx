import type { Metadata } from "next";
import { content } from "../content";
import { AppRow } from "../src/components/AppRow";
import { Footer } from "../src/components/Footer";
import { Header } from "../src/components/Header";
import { Hero } from "../src/components/Hero";
import { PrincipleItem } from "../src/components/PrincipleItem";
import { SectionLabel } from "../src/components/SectionLabel";
import { Spacer } from "../src/components/Spacer";

const { site } = content;
const siteUrl = site.siteUrl.replace(/\/+$/, "");
const canonical = `${siteUrl}/`;
const appLinks = content.apps.filter((app) => app.status === "active").map((app) => app.site.href);

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.companyName,
    locale: "en_US",
    url: canonical,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.brand.ogImage.src,
        width: site.ogImageWidth,
        height: site.ogImageHeight,
        alt: site.brand.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.brand.ogImage.src],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.companyName,
  legalName: site.legalName,
  url: canonical,
  logo: `${siteUrl}${site.brand.mark.src}`,
  description: site.shortDescription,
  sameAs: appLinks,
};
const jsonLdText = JSON.stringify(jsonLd, null, 2)
  .replace(/</g, "\\u003c")
  .replace(/>/g, "\\u003e")
  .replace(/&/g, "\\u0026");

export default function Home() {
  const { site, apps, principles } = content;
  return (
    <main className="page">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: escaped JSON-LD
        dangerouslySetInnerHTML={{ __html: jsonLdText }}
      />
      <div className="rail">
        <Header site={site} />
        <Hero site={site} />
        <section className="section section--apps">
          <div className="cell cell--stack">
            <SectionLabel section={site.appsSection} />
            <div className="apps-list">
              {apps.map((app) => (
                <AppRow key={app.id} app={app} />
              ))}
            </div>
          </div>
        </section>
        <section className="section section--approach">
          <div className="cell cell--stack">
            <SectionLabel section={site.approachSection} />
            <div className="principles">
              {principles.map((principle) => (
                <PrincipleItem key={principle.id} principle={principle} />
              ))}
            </div>
          </div>
        </section>
        <Footer site={site} />
        <Spacer />
      </div>
    </main>
  );
}
