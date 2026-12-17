import type { z } from "zod";
import type { siteSchema } from "./schema";

/**
 * Replace every field marked dummy: true before a public launch.
 * Copy lengths and line counts mirror the measured reference layout.
 * See content/README.md for field guidance.
 */
export const site: z.infer<typeof siteSchema> = {
  siteUrl: { value: "https://example.com", dummy: true },
  htmlLang: "en",
  themeColor: "#000000",

  companyName: { value: "Aster", dummy: true },
  title: { value: "Aster — Sample apps that make everyday life simpler", dummy: true },
  description: {
    value:
      "Aster creates simple, purposeful demo apps that make daily life a little easier. Meet Placeholder, Template, and more.",
    dummy: true,
  },
  shortDescription: {
    value: "Aster builds simple, purposeful demo apps that make daily life a little easier.",
    dummy: true,
  },
  legalName: { value: "Aster Sample Design Studio Ltd.", dummy: true },

  // The site never prints this address in the HTML. The build encodes it for the email script.
  email: { value: "you@example.com", dummy: true },
  contactLabel: { value: "Send a note!", dummy: true },

  hero: {
    // Keep the trailing space: the two spans read as one sentence.
    lead: { value: "Sample tools which make ", dummy: true },
    emphasis: { value: "daily living a little simpler.", dummy: true },
  },

  appsSection: {
    titleStrong: { value: "Demo Hub", dummy: true },
    titleMuted: { value: "View samples.", dummy: true },
  },
  approachSection: {
    titleStrong: { value: "Our Standard.", dummy: true },
    titleMuted: { value: "A few rules that guide our work.", dummy: true },
  },

  footerLine: { value: "Made in Sample. Designed for everyone.", dummy: true },
  copyright: { year: 2026, dummy: false },

  brand: {
    mark: {
      src: "/assets/icons/aster-mark.svg",
      displayWidth: 63,
      displayHeight: 18,
      alt: "Aster",
      dummy: true,
    },
    favicon: {
      src: "/assets/favicon.svg",
      displayWidth: 32,
      displayHeight: 32,
      alt: "",
      dummy: true,
    },
    appleTouchIcon: {
      src: "/assets/apple-touch-icon.png",
      displayWidth: 180,
      displayHeight: 180,
      alt: "",
      dummy: true,
    },
    ogImage: {
      src: "/assets/og-image.png",
      displayWidth: 1536,
      displayHeight: 1024,
      alt: "Aster — sample open graph image",
      dummy: true,
    },
    ogImageSource: {
      src: "/assets/og-image.png",
      width: 1536,
      height: 1024,
      dummy: true,
    },
  },

  // Declared social dimensions match the reference metadata. The source PNG measures 1536x1024.
  ogImageWidth: 1200,
  ogImageHeight: 630,
};
