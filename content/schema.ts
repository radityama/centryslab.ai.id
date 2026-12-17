import { z } from "zod";

const imageSchema = z.object({
  src: z.string().startsWith("/assets/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string(),
});

const appIconSchema = imageSchema.extend({
  radius: z.number().nonnegative(),
});

const textSchema = z.string().min(1);

export const siteSchema = z.object({
  siteUrl: z.string().url(),
  htmlLang: z.literal("en"),
  themeColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  companyName: textSchema,
  title: textSchema,
  description: textSchema,
  shortDescription: textSchema,
  legalName: textSchema,
  email: z.string().email(),
  contactLabel: textSchema,
  hero: z.object({
    lead: textSchema,
    emphasis: textSchema,
  }),
  appsSection: z.object({
    titleStrong: textSchema,
    titleMuted: textSchema,
  }),
  approachSection: z.object({
    titleStrong: textSchema,
    titleMuted: textSchema,
  }),
  footerLine: textSchema,
  brand: z.object({
    mark: imageSchema,
    favicon: imageSchema,
    appleTouchIcon: imageSchema,
    ogImage: imageSchema,
  }),
  ogImageWidth: z.number().int().positive(),
  ogImageHeight: z.number().int().positive(),
});

export const activeAppSchema = z.object({
  id: z.string().min(1),
  status: z.literal("active"),
  name: textSchema,
  tagline: textSchema,
  icon: appIconSchema,
  site: z.object({
    href: z.string().url(),
    label: textSchema,
  }),
});

export const comingSoonAppSchema = z.object({
  id: z.string().min(1),
  status: z.literal("coming-soon"),
  name: textSchema,
  tagline: textSchema,
  icon: appIconSchema,
});

export const appSchema = z.union([activeAppSchema, comingSoonAppSchema]);

export const appsSchema = z.array(appSchema).min(1);

export const principleSchema = z.object({
  id: z.string().min(1),
  icon: imageSchema,
  label: textSchema,
  body: textSchema,
});

export const principlesSchema = z.array(principleSchema).length(4);
