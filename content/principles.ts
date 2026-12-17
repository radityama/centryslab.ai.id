import type { z } from "zod";
import type { principlesSchema } from "./schema";

export const principles: z.infer<typeof principlesSchema> = [
  {
    id: "method",
    icon: {
      src: "/assets/icons/icon-design.svg",
      width: 20,
      height: 20,
      alt: "",
    },
    label: "Design.",
    body: "Simplicity and ease of use guide every decision.",
  },
  {
    id: "mission",
    icon: {
      src: "/assets/icons/icon-purpose.svg",
      width: 20,
      height: 20,
      alt: "",
    },
    label: "Purpose.",
    body: "Every app should have a clear reason to exist.",
  },
  {
    id: "deliberate",
    icon: {
      src: "/assets/icons/icon-excellence.svg",
      width: 20,
      height: 20,
      alt: "",
    },
    label: "Excellence.",
    body: "Every detail shapes the experience.",
  },
  {
    id: "planet",
    icon: {
      src: "/assets/icons/icon-global.svg",
      width: 20,
      height: 20,
      alt: "",
    },
    label: "Global.",
    body: "Built for users around the world, from day one.",
  },
];
