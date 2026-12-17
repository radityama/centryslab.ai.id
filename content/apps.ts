import type { z } from "zod";
import type { appsSchema } from "./schema";

/**
 * Row 1 is the active app. Row 2 uses the compact coming-soon row.
 * Keep names short (one line, no wrap) and taglines to one line at 390 px.
 */
export const apps: z.infer<typeof appsSchema> = [
  {
    id: "placeholder-app",
    status: "active",
    dummy: true,
    name: { value: "Placeholder", dummy: true },
    tagline: { value: "A simple description for this app.", dummy: true },
    icon: {
      src: "/assets/app-icons/placeholder-app.png",
      displayWidth: 42,
      displayHeight: 42,
      alt: "",
      radius: 6,
      dummy: true,
    },
    site: {
      href: { value: "https://example.com/placeholder", dummy: true },
      label: { value: "Placeholder website", dummy: true },
    },
    stores: {
      ios: { label: { value: "iOS", dummy: false }, href: { value: "#", dummy: true } },
      android: { label: { value: "Android", dummy: false }, href: { value: "#", dummy: true } },
    },
  },
  {
    id: "template-app",
    status: "coming-soon",
    dummy: true,
    name: { value: "Template", dummy: true },
    tagline: { value: "Beta.", dummy: true },
    icon: {
      src: "/assets/app-icons/template-app.png",
      displayWidth: 42,
      displayHeight: 42,
      alt: "",
      radius: 6,
      dummy: true,
    },
  },
];
