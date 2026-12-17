import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { transform } from "lightningcss";
import { content } from "../../content";
import { renderAppRow } from "../../src/components/AppRow";
import { renderEmailHeadNoscript } from "../../src/components/EmailLink";
import { renderFooter } from "../../src/components/Footer";
import { renderHeader } from "../../src/components/Header";
import { renderHero } from "../../src/components/Hero";
import { renderPrincipleItem } from "../../src/components/PrincipleItem";
import { renderSectionLabel } from "../../src/components/SectionLabel";
import { renderSpacer } from "../../src/components/Spacer";
import { absoluteUrl, escapeHtml } from "../../src/lib/html";

const ROOT = resolve(import.meta.dir, "../..");
const PUBLIC = join(ROOT, "public");
const TEMPLATE = join(ROOT, "src/pages/index.html");
const FINGERPRINT_DIRS = ["assets/fonts/", "assets/app-icons/", "assets/icons/"];

export interface DummyField {
  path: string;
  preview: string;
}

export interface BuildOptions {
  allowDummy?: boolean;
  siteUrl?: string;
  outDir?: string;
}

export interface BuildStats {
  allowDummy: boolean;
  dummyFields: number;
  siteUrl: string;
  cssBytes: number;
  jsBytes: number;
  htmlBytes: number;
  scriptSrc: string;
  sitemap: boolean;
  outDir: string;
}

/** Lists every leaf field that carries dummy: true. Container flags are not repeated. */
export function listDummyFields(value: unknown = content, path = ""): DummyField[] {
  const out: DummyField[] = [];
  const walk = (node: unknown, at: string) => {
    if (Array.isArray(node)) {
      node.forEach((item, index) => {
        walk(item, `${at}[${index}]`);
      });
      return;
    }
    if (!node || typeof node !== "object") return;
    const record = node as Record<string, unknown>;
    if (record.dummy === true) {
      if (typeof record.value === "string") {
        out.push({ path: at, preview: record.value });
      } else if (typeof record.src === "string") {
        out.push({ path: at, preview: record.src });
      }
    }
    for (const [key, child] of Object.entries(record)) {
      if (key === "dummy") continue;
      walk(child, at ? `${at}.${key}` : key);
    }
  };
  walk(value, path);
  return out;
}

function sha256(data: string | Uint8Array): string {
  return createHash("sha256").update(data).digest("hex");
}

async function walkFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkFiles(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function contentTypeFor(path: string): string {
  const ext = extname(path).toLowerCase();
  const types: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".ico": "image/x-icon",
  };
  return types[ext] ?? "application/octet-stream";
}

async function copyPublic(outDir: string): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  const files = await walkFiles(PUBLIC);
  for (const file of files) {
    const rel = relative(PUBLIC, file).split(sep).join("/");
    const isFingerprinted =
      FINGERPRINT_DIRS.some((prefix) => rel.startsWith(prefix)) && extname(rel) !== ".txt";
    let targetRel = rel;
    if (isFingerprinted) {
      const bytes = await readFile(file);
      const ext = extname(rel);
      const base = rel.slice(0, -ext.length);
      targetRel = `${base}.${sha256(bytes).slice(0, 8)}${ext}`;
      map[`/${rel}`] = `/${targetRel}`;
    }
    const target = join(outDir, targetRel);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, await readFile(file));
  }
  return map;
}

function applyAssetMap(text: string, map: Record<string, string>): string {
  let out = text;
  for (const [logical, hashed] of Object.entries(map)) {
    out = out.split(logical).join(hashed);
  }
  return out;
}

function renderHead(site: typeof content.site, allowDummy: boolean, siteUrl: string): string {
  const title = escapeHtml(site.title.value);
  const description = escapeHtml(site.description.value);
  const canonical = `${siteUrl}/`;
  const ogImage = absoluteUrl(siteUrl, site.brand.ogImage.src);
  const logo = absoluteUrl(siteUrl, site.brand.mark.src);
  const activeApp = content.apps.find((app) => app.status === "active");
  const sameAs = activeApp?.status === "active" ? [activeApp.site.href.value] : [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.companyName.value,
    legalName: site.legalName.value,
    url: canonical,
    logo,
    description: site.shortDescription.value,
    sameAs,
  };
  const jsonLdText = JSON.stringify(jsonLd, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
  const robots = allowDummy ? "noindex, nofollow" : "index, follow";
  const fontPreloads = [500, 600, 700]
    .map(
      (weight) =>
        `    <link rel="preload" href="/assets/fonts/figtree-latin-${weight}-normal.woff2" as="font" type="font/woff2" crossorigin />`,
    )
    .join("\n");

  return `    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="${site.themeColor}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(site.companyName.value)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="${site.ogImageWidth}" />
    <meta property="og:image:height" content="${site.ogImageHeight}" />
    <meta property="og:image:alt" content="${escapeHtml(site.companyName.value)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />

    <link rel="icon" href="${site.brand.favicon.src}?v=2" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="${site.brand.appleTouchIcon.src}" />
${fontPreloads}
    ${renderEmailHeadNoscript()}
    <script type="application/ld+json">
${jsonLdText}
    </script>`;
}

function renderBody(): string {
  const { site, apps, principles } = content;
  const appsSection = `<section class="section section--apps">
          <div class="cell cell--stack">
            ${renderSectionLabel(site.appsSection)}
            <div class="apps-list">
              ${apps.map((app) => renderAppRow(app)).join("\n              ")}
            </div>
          </div>
        </section>`;
  const approachSection = `<section class="section section--approach">
          <div class="cell cell--stack">
            ${renderSectionLabel(site.approachSection)}
            <div class="principles">
              ${principles.map((principle) => renderPrincipleItem(principle)).join("\n              ")}
            </div>
          </div>
        </section>`;
  return [
    `        ${renderHeader(site)}`,
    `        ${renderHero(site)}`,
    `        ${appsSection}`,
    `        ${approachSection}`,
    `        ${renderFooter(site)}`,
    `        ${renderSpacer()}`,
  ].join("\n");
}

async function buildScript(outDir: string): Promise<{ rel: string; bytes: number }> {
  const result = await Bun.build({
    entrypoints: [join(ROOT, "src/scripts/email.ts")],
    minify: true,
    target: "browser",
    format: "iife",
    write: false,
  } as Parameters<typeof Bun.build>[0] & { write: false });
  if (!result.success || result.outputs.length === 0) {
    throw new Error(`Email script build failed: ${result.logs.map(String).join("\n")}`);
  }
  const output = result.outputs[0];
  if (!output) throw new Error("Email script build produced no output.");
  const text = await output.text();
  const hash = sha256(text).slice(0, 8);
  const rel = `assets/js/email.${hash}.js`;
  const target = join(outDir, rel);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, text);
  return { rel, bytes: Buffer.byteLength(text) };
}

async function buildCss(assetMap: Record<string, string>): Promise<string> {
  const sources = await Promise.all(
    ["tokens.css", "base.css", "page.css"].map((name) =>
      readFile(join(ROOT, "src/styles", name), "utf8"),
    ),
  );
  const combined = applyAssetMap(sources.join("\n"), assetMap);
  const result = transform({
    filename: "styles.css",
    code: Buffer.from(combined),
    minify: true,
  });
  return Buffer.from(result.code).toString("utf8");
}

export async function buildSite(options: BuildOptions = {}): Promise<BuildStats> {
  const allowDummy = options.allowDummy === true;
  const outDir = options.outDir ?? join(ROOT, "dist");
  const siteUrl = (options.siteUrl ?? process.env.SITE_URL ?? content.site.siteUrl.value).replace(
    /\/+$/,
    "",
  );
  const dummyFields = listDummyFields();
  if (dummyFields.length > 0 && !allowDummy) {
    const sample = dummyFields
      .slice(0, 8)
      .map((field) => `  - ${field.path}`)
      .join("\n");
    throw new Error(
      `Production build blocked: ${dummyFields.length} dummy field(s) remain.\n${sample}\nReplace them in /content, or set ALLOW_DUMMY=true for a staging build only.`,
    );
  }

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const assetMap = await copyPublic(outDir);
  const script = await buildScript(outDir);
  const css = await buildCss(assetMap);
  const template = await readFile(TEMPLATE, "utf8");
  let html = template
    .replace("{{HTML_LANG}}", content.site.htmlLang)
    .replace("{{HEAD}}", renderHead(content.site, allowDummy, siteUrl))
    .replace("{{CSS}}", css)
    .replace("{{BODY}}", renderBody())
    .replace("{{SCRIPT_SRC}}", `/${script.rel}`);
  html = applyAssetMap(html, assetMap);
  if (allowDummy) {
    html = html.replace("<!doctype html>", "<!doctype html>\n<!-- DUMMY CONTENT -->");
  }
  await writeFile(join(outDir, "index.html"), html);

  // robots.txt: no sitemap line while dummy content is present.
  const robotsBase = (await readFile(join(PUBLIC, "robots.txt"), "utf8")).trimEnd();
  const robots = allowDummy
    ? `${robotsBase}\n`
    : `${robotsBase}\nSitemap: ${siteUrl}/sitemap.xml\n`;
  await writeFile(join(outDir, "robots.txt"), robots);

  if (!allowDummy) {
    const today = new Date().toISOString().slice(0, 10);
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
    await writeFile(join(outDir, "sitemap.xml"), sitemap);
  }

  // A small static 404 page uses the same tokens and styles.
  const notFound = template
    .replace("{{HTML_LANG}}", content.site.htmlLang)
    .replace(
      "{{HEAD}}",
      `    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Page not found — ${escapeHtml(content.site.companyName.value)}</title>\n    <meta name="robots" content="${allowDummy ? "noindex, nofollow" : "noindex, follow"}" />\n    <link rel="icon" href="${content.site.brand.favicon.src}?v=2" type="image/svg+xml" />`,
    )
    .replace("{{CSS}}", css)
    .replace(
      "{{BODY}}",
      `        <section class="section section--hero">\n          <div class="cell cell--hero">\n            <h1 class="hero"><span class="hero__strong">Page not found.</span></h1>\n          </div>\n        </section>`,
    )
    .replace("{{SCRIPT_SRC}}", `/${script.rel}`);
  const notFoundPage = applyAssetMap(notFound, assetMap);
  await writeFile(
    join(outDir, "404.html"),
    allowDummy
      ? notFoundPage.replace("<!doctype html>", "<!doctype html>\n<!-- DUMMY CONTENT -->")
      : notFoundPage,
  );

  return {
    allowDummy,
    dummyFields: dummyFields.length,
    siteUrl,
    cssBytes: Buffer.byteLength(css),
    jsBytes: script.bytes,
    htmlBytes: Buffer.byteLength(html),
    scriptSrc: `/${script.rel}`,
    sitemap: !allowDummy,
    outDir,
  };
}

export { contentTypeFor };
