import type { MetadataRoute } from "next";
import { content } from "../content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${content.site.siteUrl.replace(/\/+$/, "")}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
