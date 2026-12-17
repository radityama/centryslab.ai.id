import { resolve } from "node:path";
import { buildSite } from "./lib/build-site";
import { startStaticServer } from "./lib/serve-static";

const port = Number(process.env.PORT ?? 3000);
const root = resolve("dist");

try {
  const stats = await buildSite({ allowDummy: true, outDir: root });
  startStaticServer({ root, port, hostname: "0.0.0.0" });
  console.log(
    `Dev server: http://0.0.0.0:${port} (staging/dummy mode, ${stats.dummyFields} dummy fields). Restart after editing content or CSS.`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
