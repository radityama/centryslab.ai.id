import type { MetadataRoute } from "next";
import { content } from "../content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = content.site.siteUrl.replace(/\/+$/, "");
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
