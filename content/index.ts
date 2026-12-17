import { apps } from "./apps";
import { principles } from "./principles";
import { appsSchema, principlesSchema, siteSchema } from "./schema";
import { site } from "./site";

/** Parsed at module load: a bad edit fails the build with a readable Zod error. */
export const content = {
  site: siteSchema.parse(site),
  apps: appsSchema.parse(apps),
  principles: principlesSchema.parse(principles),
};

export type SiteContent = typeof content.site;
export type AppContent = (typeof content.apps)[number];
export type PrincipleContent = (typeof content.principles)[number];
export { apps, principles, site };
