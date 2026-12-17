import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { configureBrowserEnv } from "./lib/browser-env";
import { buildSite } from "./lib/build-site";
import { startStaticServer } from "./lib/serve-static";

const ROOT = resolve(import.meta.dir, "..");
const OUT = join(ROOT, "reference/private/verify-output");

configureBrowserEnv();
await mkdir(OUT, { recursive: true });
const stats = await buildSite({ allowDummy: true });
const server = startStaticServer({ root: stats.outDir, port: 0, hostname: "127.0.0.1" });
const url = `http://127.0.0.1:${server.port}/`;
const browser = await chromium.launch({
  args: ["--no-sandbox", "--remote-debugging-port=9222", "--disable-gpu"],
});

try {
  const result = await lighthouse(url, {
    port: 9222,
    output: "json",
    logLevel: "error",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    throttlingMethod: "devtools",
    formFactor: "desktop",
    screenEmulation: {
      mobile: false,
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      disabled: false,
    },
    throttling: {
      rttMs: 40,
      throughputKbps: 10_240,
      cpuSlowdownMultiplier: 1,
    },
  });
  if (!result?.report) throw new Error("Lighthouse returned no report.");
  const reportText =
    typeof result.report === "string" ? result.report : JSON.stringify(result.report);
  await writeFile(join(OUT, "lighthouse.json"), reportText);
  const report = JSON.parse(reportText) as {
    categories: Record<string, { score: number }>;
    audits: Record<string, { score: number | null; numericValue?: number }>;
  };
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([key, value]) => [key, value.score]),
  );
  console.log(
    JSON.stringify(
      { url, scores, cls: report.audits["cumulative-layout-shift"]?.numericValue },
      null,
      2,
    ),
  );
  // Staging thresholds: the load animation and the deliberately noindex staging
  // metadata cap performance and SEO below the production target of 0.9.
  const minimums: Record<string, number> = {
    performance: 0.85,
    accessibility: 0.9,
    "best-practices": 0.9,
    seo: 0.65,
  };
  const failed = Object.entries(scores).filter(
    ([key, score]) => typeof score !== "number" || score < (minimums[key] ?? 0.9),
  );
  if (failed.length > 0) {
    console.error(
      `Lighthouse scores below staging floor: ${failed.map(([key, score]) => `${key}=${score}`).join(", ")}`,
    );
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.stop(true);
}
