import type { z } from "zod";
import type { appsSchema } from "./schema";

/**
 * Add as many entries as needed. "active" renders a full app card with a site link;
 * "coming-soon" renders a compact row. Keep names short (one line at 390 px).
 */
export const apps: z.infer<typeof appsSchema> = [
  {
    id: "centrys",
    status: "active",
    name: "Centrys",
    tagline: "Independent app studio.",
    icon: {
      src: "/assets/app-icons/centrys.png",
      width: 512,
      height: 512,
      alt: "",
      radius: 6,
    },
    site: {
      href: "https://centryslab.ai.id",
      label: "Centrys website",
    },
  },
  {
    id: "centrys-labs",
    status: "coming-soon",
    name: "Centrys Labs",
    tagline: "Experiments in progress.",
    icon: {
      src: "/assets/app-icons/centrys-labs.png",
      width: 512,
      height: 512,
      alt: "",
      radius: 6,
    },
  },
];
