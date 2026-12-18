import type { z } from "zod";
import type { appsSchema } from "./schema";

/**
 * Add as many entries as needed. "active" renders a full app card with a site link;
 * "coming-soon" renders a compact row. Keep names short (one line at 390 px).
 */
export const apps: z.infer<typeof appsSchema> = [
  {
    id: "pensum",
    status: "coming-soon",
    name: "Pensum | On Development",
    tagline: "Pensum wraps coding-agent CLIs in a native chat UI.",
    icon: {
      src: "/assets/app-icons/pensum.png",
      width: 512,
      height: 512,
      alt: "",
      radius: 6,
    },
  },
  {
    id: "stagzero",
    status: "coming-soon",
    name: "StageZero",
    tagline: "Experiments in progress.",
    icon: {
      src: "/assets/app-icons/stagezero.svg",
      width: 512,
      height: 512,
      alt: "",
      radius: 6,
    },
  },
];
