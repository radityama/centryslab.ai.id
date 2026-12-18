import type { Metadata, Viewport } from "next";
import { content } from "../content";
import { HolidaySeason } from "../src/components/HolidaySeason";
import "../src/styles/tokens.css";
import "../src/styles/base.css";
import "../src/styles/page.css";

const { site } = content;
const siteUrl = site.siteUrl.replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: site.brand.favicon.src, type: "image/svg+xml" }],
    apple: site.brand.appleTouchIcon.src,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.htmlLang}>
      <head>
        {[500, 600, 700].map((weight) => (
          <link
            key={weight}
            rel="preload"
            href={`/assets/fonts/figtree-latin-${weight}-normal.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <noscript>
          <style>{".section--header .btn.email-link{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <HolidaySeason />
        {children}
      </body>
    </html>
  );
}
