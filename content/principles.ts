import type { z } from "zod";
import type { principlesSchema } from "./schema";

/**
 * Four short principles. Keep each label to one word plus a period.
 * Each body starts after the label on the same line and must fit in four lines
 * at 390 px and three lines at 768 px and wider.
 */
export const principles: z.infer<typeof principlesSchema> = [
  {
    id: "method",
    dummy: true,
    icon: {
      src: "/assets/icons/principle-method.svg",
      displayWidth: 20,
      displayHeight: 20,
      alt: "",
      dummy: true,
    },
    label: { value: "Method.", dummy: true },
    body: { value: "Simple, honest choices shape each screen we make.", dummy: true },
  },
  {
    id: "mission",
    dummy: true,
    icon: {
      src: "/assets/icons/principle-mission.svg",
      displayWidth: 20,
      displayHeight: 20,
      alt: "",
      dummy: true,
    },
    label: { value: "Mission.", dummy: true },
    body: { value: "Every feature needs a clear reason to be here.", dummy: true },
  },
  {
    id: "deliberate",
    dummy: true,
    icon: {
      src: "/assets/icons/principle-deliberate.svg",
      displayWidth: 20,
      displayHeight: 20,
      alt: "",
      dummy: true,
    },
    label: { value: "Deliberate.", dummy: true },
    body: { value: "Careful craft shapes every detail.", dummy: true },
  },
  {
    id: "planet",
    dummy: true,
    icon: {
      src: "/assets/icons/principle-planet.svg",
      displayWidth: 20,
      displayHeight: 20,
      alt: "",
      dummy: true,
    },
    label: { value: "Planet.", dummy: true },
    body: { value: "Built for people in every market on the planet.", dummy: true },
  },
];
