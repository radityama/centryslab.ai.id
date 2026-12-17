import type { MetadataRoute } from "next";
import { content } from "../content";

const { site } = content;

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.companyName,
    short_name: site.companyName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: site.themeColor,
    theme_color: site.themeColor,
    icons: [
      { src: site.brand.favicon.src, sizes: "any", type: "image/svg+xml" },
      {
        src: site.brand.appleTouchIcon.src,
        sizes: `${site.brand.appleTouchIcon.width}x${site.brand.appleTouchIcon.height}`,
        type: "image/png",
      },
    ],
  };
}
