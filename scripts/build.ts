import { buildSite } from "./lib/build-site";

const allowDummy = process.argv.includes("--allow-dummy") || process.env.ALLOW_DUMMY === "true";

try {
  const stats = await buildSite({ allowDummy });
  console.log(
    JSON.stringify(
      {
        built: stats.outDir,
        mode: stats.allowDummy ? "staging (dummy content allowed)" : "production",
        dummyFields: stats.dummyFields,
        cssBytes: stats.cssBytes,
        jsBytes: stats.jsBytes,
        htmlBytes: stats.htmlBytes,
        scriptSrc: stats.scriptSrc,
        sitemap: stats.sitemap,
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
