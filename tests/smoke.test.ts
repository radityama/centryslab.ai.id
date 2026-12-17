import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { content } from "../content";
import { encodeEmailEntities, encodeEmailPayload } from "../src/lib/html";

const publicDir = join(import.meta.dir, "..", "public");

function expectAsset(src: string) {
  expect(existsSync(join(publicDir, src)), `missing public asset: ${src}`).toBe(true);
}

test("content has unique ids and valid app states", () => {
  const appIds = content.apps.map((app) => app.id);
  const principleIds = content.principles.map((principle) => principle.id);
  expect(new Set(appIds).size).toBe(appIds.length);
  expect(new Set(principleIds).size).toBe(principleIds.length);
  expect(content.apps.some((app) => app.status === "active")).toBe(true);
  expect(content.principles).toHaveLength(4);
});

test("all referenced assets exist in public/", () => {
  const { brand } = content.site;
  for (const asset of [brand.mark, brand.favicon, brand.appleTouchIcon, brand.ogImage]) {
    expectAsset(asset.src);
  }
  for (const app of content.apps) expectAsset(app.icon.src);
  for (const principle of content.principles) expectAsset(principle.icon.src);
  expectAsset("/assets/icons/icon-external.svg");
});

test("email encoding hides the address and round-trips", () => {
  const email = content.site.email;
  const entities = encodeEmailEntities(email);
  expect(entities).not.toContain("@");
  expect(entities).toStartWith("&#");

  const payload = encodeEmailPayload(email);
  const decoded = String.fromCodePoint(...payload.split(",").map(Number));
  expect(decoded).toBe(email);
});
