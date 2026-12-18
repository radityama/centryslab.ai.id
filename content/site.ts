import type { z } from "zod";
import type { siteSchema } from "./schema";

export const site: z.infer<typeof siteSchema> = {
  siteUrl: process.env.SITE_URL ?? "https://centryslab.ai.id",
  htmlLang: "en",
  themeColor: "#000000",

  companyName: "Centrys Labs",
  title: "Centrys — Simple apps for everyday life",
  description:
    "Centrys Labs is an independent app studio building simple, purposeful apps that make everyday life a little easier.",
  shortDescription: "Building apps that make everyday life a little better.",
  legalName: "Centrys Labs LLC",

  // The site never prints this address in the HTML. The build encodes it for the email script.
  email: process.env.CONTACT_EMAIL ?? "hello@centryslab.ai.id",
  contactLabel: "Get in touch",

  hero: {
    // Keep the trailing space: the two spans read as one sentence.
    lead: "Building apps that make",
    emphasis: " everyday life a little better.",
  },

  appsSection: {
    titleStrong: "Apps",
    titleMuted: "Built by Centrys.",
  },
  approachSection: {
    titleStrong: "Principles.",
    titleMuted: "A few rules that guide our work.",
  },

  footerLine: "Made in Brazil. Designed for the world.",

  brand: {
    mark: {
      src: "/assets/icons/centrys-mark.svg",
      width: 234,
      height: 64,
      alt: "Centrys",
    },
    favicon: {
      src: "/assets/favicon.svg",
      width: 32,
      height: 32,
      alt: "",
    },
    appleTouchIcon: {
      src: "/assets/apple-touch-icon.png",
      width: 180,
      height: 180,
      alt: "",
    },
    ogImage: {
      src: "/assets/og-image.png",
      width: 1200,
      height: 630,
      alt: "Centrys — simple apps for everyday life",
    },
  },

  ogImageWidth: 1200,
  ogImageHeight: 630,
};
