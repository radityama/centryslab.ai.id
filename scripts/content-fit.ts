import { rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { content } from "../content";
import baseline from "../reference/verify-baseline.json";
import { configureBrowserEnv } from "./lib/browser-env";
import { buildSite, listDummyFields } from "./lib/build-site";
import { startStaticServer } from "./lib/serve-static";

const ROOT = resolve(import.meta.dir, "..");
const TMP_OUT = join(ROOT, "reports/content-fit-dist");

interface FitIssue {
  field: string;
  detail: string;
}

const bl: any = baseline;
const issues: FitIssue[] = [];
const notes: string[] = [];

function norm(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function checkText(field: string, value: string, targetChars: number, targetWords: number): void {
  const text = norm(value);
  const chars = text.length;
  const words = text.length === 0 ? 0 : text.split(" ").length;
  const charLimit = Math.max(1, Math.round(targetChars * 0.03));
  const charDelta = Math.abs(chars - targetChars);
  const wordDelta = Math.abs(words - targetWords);
  if (charDelta > charLimit) {
    issues.push({
      field,
      detail: `${chars} chars vs target ${targetChars} (allowed ±${charLimit})`,
    });
  }
  if (wordDelta > 2) {
    issues.push({ field, detail: `${words} words vs target ${targetWords} (allowed ±2)` });
  }
}

function checkMeta(): void {
  const meta = bl.meta;
  checkText("site.title", content.site.title.value, meta.title, 8);
  checkText("site.description", content.site.description.value, meta.description, 19);
  checkText(
    "site.shortDescription",
    content.site.shortDescription.value,
    meta.shortDescription,
    12,
  );
  checkText("site.companyName", content.site.companyName.value, meta.companyName, 1);
  checkText("site.legalName", content.site.legalName.value, meta.legalName, 5);
  // The brief mandates you@example.com, so the email is exempt from length matching.
  if (content.site.email.value !== "you@example.com") {
    issues.push({ field: "site.email", detail: "must be the mandated you@example.com" });
  }
  checkText("site.contactLabel", content.site.contactLabel.value, meta.contactLabel, 3);
  checkText("site.footerLine", content.site.footerLine.value, meta.footerLine, 7);

  const hero = `${content.site.hero.lead.value}${content.site.hero.emphasis.value}`;
  const heroBase = bl.layouts["390"].textBoxes[".hero"][0];
  checkText("site.hero", hero, heroBase.charsNormalized, heroBase.words);

  const appsTitle = `${content.site.appsSection.titleStrong.value} ${content.site.appsSection.titleMuted.value}`;
  const appsBase = bl.layouts["390"].textBoxes[".section-title"][0];
  checkText("site.appsSection", appsTitle, appsBase.charsNormalized, appsBase.words);

  const approachTitle = `${content.site.approachSection.titleStrong.value} ${content.site.approachSection.titleMuted.value}`;
  const approachBase = bl.layouts["390"].textBoxes[".section-title"][1];
  checkText(
    "site.approachSection",
    approachTitle,
    approachBase.charsNormalized,
    approachBase.words,
  );

  const footerLeft = `${content.site.footerLine.value} ${content.site.legalName.value}`;
  const footerBase = bl.layouts["390"].textBoxes[".footer__left"][0];
  checkText("site.footerLeft", footerLeft, footerBase.charsNormalized, footerBase.words);

  const footerRight = `© ${content.site.copyright.year}`;
  const rightBase = bl.layouts["390"].textBoxes[".footer__right"][0];
  checkText("site.footerRight", footerRight, rightBase.charsNormalized, rightBase.words);

  const btnBase = bl.layouts["390"].textBoxes[".btn"];
  checkText(
    "site.contactLabel",
    content.site.contactLabel.value,
    btnBase[0].charsNormalized,
    btnBase[0].words,
  );

  content.apps.forEach((app, index) => {
    const nameBase = bl.layouts["390"].textBoxes[".app-name"][index];
    const descBase = bl.layouts["390"].textBoxes[".app-desc"][index];
    if (nameBase)
      checkText(`apps[${index}].name`, app.name.value, nameBase.charsNormalized, nameBase.words);
    if (descBase)
      checkText(
        `apps[${index}].tagline`,
        app.tagline.value,
        descBase.charsNormalized,
        descBase.words,
      );
  });

  const active = content.apps.find((app) => app.status === "active");
  if (active?.status === "active") {
    checkText(
      "apps[0].stores.ios",
      active.stores.ios.label.value,
      btnBase[1].charsNormalized,
      btnBase[1].words,
    );
    checkText(
      "apps[0].stores.android",
      active.stores.android.label.value,
      btnBase[2].charsNormalized,
      btnBase[2].words,
    );
  }

  content.principles.forEach((principle, index) => {
    const labelBase = bl.layouts["390"].textBoxes[".principle__label"][index];
    const bodyBase = bl.layouts["390"].textBoxes[".principle__body"][index];
    if (labelBase)
      checkText(
        `principles[${index}].label`,
        principle.label.value,
        labelBase.charsNormalized,
        labelBase.words,
      );
    if (bodyBase)
      checkText(
        `principles[${index}].body`,
        principle.body.value,
        bodyBase.charsNormalized,
        bodyBase.words,
      );
  });
}

function checkAssetRatios(): void {
  const mark = content.site.brand.mark;
  if (Math.abs(mark.displayWidth / mark.displayHeight - 63 / 18) > 0.01) {
    issues.push({ field: "brand.mark", detail: "display aspect ratio differs from 63:18" });
  }
  content.apps.forEach((app, index) => {
    if (app.icon.displayWidth !== 42 || app.icon.displayHeight !== 42 || app.icon.radius !== 6) {
      issues.push({
        field: `apps[${index}].icon`,
        detail: "display size or radius differs from 42x42 r6",
      });
    }
  });
  content.principles.forEach((principle, index) => {
    if (principle.icon.displayWidth !== 20 || principle.icon.displayHeight !== 20) {
      issues.push({
        field: `principles[${index}].icon`,
        detail: "display size differs from 20x20",
      });
    }
  });
}

async function checkBrowser(): Promise<void> {
  await buildSite({ allowDummy: true, outDir: TMP_OUT });
  const server = startStaticServer({ root: TMP_OUT, port: 0, hostname: "127.0.0.1" });
  const baseUrl = `http://127.0.0.1:${server.port}`;
  configureBrowserEnv();
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  try {
    for (const width of [390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1100);
      const result = await page.evaluate(() => {
        const lines = (selector: string): number[] =>
          [...document.querySelectorAll(selector)].map((element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
          });
        const doc = document.documentElement;
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          lines: {
            ".hero": lines(".hero"),
            ".section-title": lines(".section-title"),
            ".app-name": lines(".app-name"),
            ".app-desc": lines(".app-desc"),
            ".principle__text": lines(".principle__text"),
            ".footer__left": lines(".footer__left"),
            ".footer__right": lines(".footer__right"),
          },
        };
      });
      if (result.scrollWidth > result.clientWidth || result.bodyScrollWidth > result.clientWidth) {
        issues.push({
          field: `layout@${width}`,
          detail: `horizontal overflow: scrollWidth ${result.scrollWidth}, body ${result.bodyScrollWidth}, client ${result.clientWidth}`,
        });
      }
      const base = bl.layouts[String(width)] as {
        textBoxes: Record<string, { lines: number }[]>;
      };
      for (const [selector, counts] of Object.entries(result.lines)) {
        const expected = base.textBoxes[selector]?.map((item) => item.lines) ?? [];
        if (JSON.stringify(counts) !== JSON.stringify(expected)) {
          issues.push({
            field: `${selector}@${width}`,
            detail: `line counts ${JSON.stringify(counts)} vs baseline ${JSON.stringify(expected)}`,
          });
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.stop(true);
    await rm(TMP_OUT, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const dummy = listDummyFields();
  notes.push(`${dummy.length} dummy leaf fields remain (staging only).`);
  checkMeta();
  checkAssetRatios();
  await checkBrowser();

  if (issues.length > 0) {
    console.error(`Content fit failed with ${issues.length} issue(s):`);
    for (const issue of issues) console.error(`  - ${issue.field}: ${issue.detail}`);
    process.exit(1);
  }
  console.log("Content fit passed.");
  for (const note of notes) console.log(`  - ${note}`);
  console.log(
    "  - character/word targets, line counts, overflow, and icon slots match the baseline.",
  );
}

await main();
