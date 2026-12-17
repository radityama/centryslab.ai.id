import { z } from "zod";

export const copyFieldSchema = z.object({
  value: z.string().min(1),
  dummy: z.boolean(),
});

export const emailFieldSchema = copyFieldSchema.extend({
  value: z.string().email(),
});

export const hrefFieldSchema = z.object({
  value: z.string().min(1),
  dummy: z.boolean(),
});

export const imageAssetSchema = z.object({
  src: z.string().startsWith("/assets/"),
  displayWidth: z.number().int().positive(),
  displayHeight: z.number().int().positive(),
  alt: z.string(),
  dummy: z.boolean(),
});

export const sourceImageSchema = z.object({
  src: z.string().startsWith("/assets/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  dummy: z.boolean(),
});

export const siteSchema = z.object({
  siteUrl: copyFieldSchema,
  htmlLang: z.literal("en"),
  themeColor: z.literal("#000000"),
  companyName: copyFieldSchema,
  title: copyFieldSchema,
  description: copyFieldSchema,
  shortDescription: copyFieldSchema,
  legalName: copyFieldSchema,
  email: emailFieldSchema,
  contactLabel: copyFieldSchema,
  hero: z.object({
    lead: copyFieldSchema,
    emphasis: copyFieldSchema,
  }),
  appsSection: z.object({
    titleStrong: copyFieldSchema,
    titleMuted: copyFieldSchema,
  }),
  approachSection: z.object({
    titleStrong: copyFieldSchema,
    titleMuted: copyFieldSchema,
  }),
  footerLine: copyFieldSchema,
  copyright: z.object({
    year: z.number().int().min(2024).max(2100),
    dummy: z.boolean(),
  }),
  brand: z.object({
    mark: imageAssetSchema,
    favicon: imageAssetSchema,
    appleTouchIcon: imageAssetSchema,
    ogImage: imageAssetSchema,
    ogImageSource: sourceImageSchema,
  }),
  ogImageWidth: z.number().int().positive(),
  ogImageHeight: z.number().int().positive(),
});

export const appIconSchema = imageAssetSchema.extend({
  radius: z.number().nonnegative(),
});

export const storeLinkSchema = z.object({
  label: copyFieldSchema,
  href: hrefFieldSchema,
});

export const activeAppSchema = z.object({
  id: z.string().min(1),
  status: z.literal("active"),
  dummy: z.boolean(),
  name: copyFieldSchema,
  tagline: copyFieldSchema,
  icon: appIconSchema,
  site: z.object({
    href: hrefFieldSchema,
    label: copyFieldSchema,
  }),
  stores: z.object({
    ios: storeLinkSchema,
    android: storeLinkSchema,
  }),
});

export const comingSoonAppSchema = z.object({
  id: z.string().min(1),
  status: z.literal("coming-soon"),
  dummy: z.boolean(),
  name: copyFieldSchema,
  tagline: copyFieldSchema,
  icon: appIconSchema,
});

export const appSchema = z.union([activeAppSchema, comingSoonAppSchema]);

export const principleSchema = z.object({
  id: z.string().min(1),
  dummy: z.boolean(),
  icon: imageAssetSchema,
  label: copyFieldSchema,
  body: copyFieldSchema,
});

export const appsSchema = z
  .array(appSchema)
  .length(2)
  .refine((items) => items[0]?.status === "active" && items[1]?.status === "coming-soon", {
    message: "The layout has one active app followed by one coming-soon app.",
  });

export const principlesSchema = z.array(principleSchema).length(4);
