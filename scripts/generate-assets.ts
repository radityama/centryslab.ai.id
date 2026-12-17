/**
 * Generates the neutral dummy assets. Run with `bun run assets:generate`.
 * All artwork here is original placeholder geometry: no gradients, no brand marks.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Page } from "playwright";
import sharp from "sharp";
import { configureBrowserEnv } from "./lib/browser-env";

const PUBLIC = "public/assets";
const ICON_COLOR = "#8E8E8E";

function pixelRects(pattern: string[], viewBoxW: number, viewBoxH: number): string {
  const rows = pattern.length;
  const cols = Math.max(...pattern.map((row) => row.length));
  const cellW = viewBoxW / cols;
  const cellH = viewBoxH / rows;
  const rects: string[] = [];
  for (let y = 0; y < rows; y += 1) {
    const row = pattern[y] ?? "";
    let x = 0;
    while (x < cols) {
      if (row[x] !== "#") {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < cols && row[end] === "#") end += 1;
      const rx = (x * cellW).toFixed(4);
      const ry = (y * cellH).toFixed(4);
      const rw = ((end - x) * cellW).toFixed(4);
      const rh = cellH.toFixed(4);
      rects.push(`<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}"/>`);
      x = end;
    }
  }
  return rects.join("");
}

function pixelSvg(viewBoxW: number, viewBoxH: number, pattern: string[]): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${viewBoxW}" height="${viewBoxH}" viewBox="0 0 ${viewBoxW} ${viewBoxH}" fill="none"><g fill="${ICON_COLOR}">${pixelRects(pattern, viewBoxW, viewBoxH)}</g></svg>\n`;
}

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="63" height="18" viewBox="0 0 63 18" fill="none">
  <g stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 15.5 5.5 2.5 10 15.5M2.8 11h5.4"/>
    <path d="M18.5 4.2c-1.3-1.6-3.7-1.8-5.1-.8-1.6 1.2-1.2 3.4.8 4.2l2 .8c2.2.8 2.6 3.2 1 4.5-1.4 1.2-4 1.1-5.6-.5"/>
    <path d="M22 2.8h9M26.5 2.8v12.7"/>
    <path d="M43 2.8h-8v12.7h8M35 9.1h7"/>
    <path d="M47 15.5V2.8h5c3.2 0 4.4 1.6 4.4 3.4 0 2-1.4 3.4-4.4 3.4h-5M52.2 9.6l4.4 5.9"/>
  </g>
  <circle cx="60.6" cy="4.4" r="1.2" fill="#FFFFFF"/>
</svg>
`;

const linkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <g stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M6.4 4.2H1.4v7.6h5M9.6 4.2h5v7.6h-5"/>
    <path d="M5.2 8h5.6M8.6 5.8 10.8 8 8.6 10.2"/>
  </g>
</svg>
`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#000000"/>
  <g stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round">
    <path d="M16 9v14M9.94 12.5l12.12 7M22.06 12.5 9.94 19.5"/>
  </g>
</svg>
`;

const patterns = {
  method: [
    "....#....",
    "...###...",
    "..#####..",
    ".#######.",
    "#########",
    ".#######.",
    "..#####..",
    "...###...",
    "....#....",
  ],
  mission: [
    "...........",
    "...#####...",
    "...#...#...",
    "...#...#...",
    "...#####...",
    "...#.......",
    "...#.......",
    "...#.......",
    "...#.......",
    "...#.......",
    "...#.......",
  ],
  deliberate: [
    "...........",
    "...........",
    ".....#.....",
    "....###....",
    "###########",
    ".#########.",
    "..#######..",
    "...#####...",
    "..###.###..",
    ".##.....##.",
    "...........",
  ],
  planet: [
    "...........",
    "...#####...",
    ".##..#..##.",
    ".#..###..#.",
    "#..#.#.#..#",
    "#..#####..#",
    "#..#.#.#..#",
    ".#..###..#.",
    ".##..#..##.",
    "...#####...",
    "...........",
  ],
} as const;

async function figtreeFaces(): Promise<string> {
  const weights = [500, 600, 700];
  const faces = await Promise.all(
    weights.map(async (weight) => {
      const bytes = await readFile(
        `node_modules/@fontsource/figtree/files/figtree-latin-${weight}-normal.woff2`,
      );
      return `@font-face{font-family:"Figtree";font-style:normal;font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${bytes.toString("base64")}) format("woff2");}`;
    }),
  );
  return faces.join("\n");
}

async function renderHtml(
  page: Page,
  html: string,
  width: number,
  height: number,
  outPath: string,
  transparent = false,
) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const shot = await page.screenshot({ omitBackground: transparent, type: "png" });
  if (transparent) {
    await sharp(shot).ensureAlpha().png().toFile(outPath);
  } else {
    await writeFile(outPath, shot);
  }
}

async function main() {
  await mkdir(join(PUBLIC, "icons"), { recursive: true });
  await mkdir(join(PUBLIC, "app-icons"), { recursive: true });

  await writeFile(join(PUBLIC, "icons/aster-mark.svg"), markSvg);
  await writeFile(join(PUBLIC, "icons/icon-external.svg"), linkSvg);
  await writeFile(
    join(PUBLIC, "icons/principle-method.svg"),
    pixelSvg(16.3463, 16.3637, [...patterns.method]),
  );
  await writeFile(
    join(PUBLIC, "icons/principle-mission.svg"),
    pixelSvg(20, 20, [...patterns.mission]),
  );
  await writeFile(
    join(PUBLIC, "icons/principle-deliberate.svg"),
    pixelSvg(20, 20, [...patterns.deliberate]),
  );
  await writeFile(
    join(PUBLIC, "icons/principle-planet.svg"),
    pixelSvg(20, 20, [...patterns.planet]),
  );
  await writeFile(join(PUBLIC, "favicon.svg"), faviconSvg);

  configureBrowserEnv();
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const faces = await figtreeFaces();

  const appIconHtml = (
    size: number,
    bg: string,
    fg: string,
    accent: string,
    shape: "square" | "diamond",
  ) => `<!doctype html><html><head><style>
    *{box-sizing:border-box}html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:${bg}}
    .wrap{width:100%;height:100%;display:grid;place-items:center}
    .shape{width:${Math.round(size * 0.46)}px;height:${Math.round(size * 0.46)}px;background:${fg};border-radius:${Math.round(size * 0.09)}px;transform:rotate(${shape === "diamond" ? 45 : 0}deg);display:grid;place-items:center}
    .dot{width:${Math.round(size * 0.16)}px;height:${Math.round(size * 0.16)}px;background:${accent};border-radius:${shape === "diamond" ? "50%" : `${Math.round(size * 0.03)}px`};transform:rotate(${shape === "diamond" ? -45 : 0}deg)}
  </style></head><body><div class="wrap"><div class="shape"><div class="dot"></div></div></div></body></html>`;

  await renderHtml(
    page,
    appIconHtml(662, "#E9A23B", "#FFF7E8", "#1C1C1C", "square"),
    662,
    662,
    join(PUBLIC, "app-icons/placeholder-app.png"),
    true,
  );
  await renderHtml(
    page,
    appIconHtml(512, "#4F7CAC", "#F4F8FC", "#16283B", "diamond"),
    512,
    512,
    join(PUBLIC, "app-icons/template-app.png"),
    true,
  );

  const touchHtml = `<!doctype html><html><head><style>
    *{box-sizing:border-box}html,body{margin:0;width:180px;height:180px;overflow:hidden;background:#000}
    svg{display:block;width:180px;height:180px}
  </style></head><body><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#000"/><g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M16 9v14M9.94 12.5l12.12 7M22.06 12.5 9.94 19.5"/></g></svg></body></html>`;
  await renderHtml(page, touchHtml, 180, 180, join(PUBLIC, "apple-touch-icon.png"), true);

  const ogHtml = `<!doctype html><html><head><style>
    ${faces}
    *{box-sizing:border-box}html,body{margin:0;width:1536px;height:1024px;overflow:hidden;background:#000;color:#fff;font-family:"Figtree",sans-serif}
    .frame{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
    .rail{width:860px;height:100%;border-left:1px solid #1b1b1b;border-right:1px solid #1b1b1b;padding:96px 72px;display:flex;flex-direction:column;justify-content:space-between}
    .top{display:flex;align-items:center;justify-content:space-between}
    .brand{font-size:30px;font-weight:700;letter-spacing:-0.02em}
    .tag{font-size:18px;font-weight:600;color:#8e8e8e;border:1px solid #2d2d2d;border-radius:999px;padding:10px 18px}
    .tile{width:112px;height:112px;border-radius:24px;background:#E9A23B;display:grid;place-items:center;margin-bottom:40px}
    .tile i{display:block;width:48px;height:48px;border-radius:10px;background:#FFF7E8}
    h1{font-size:84px;line-height:88px;font-weight:600;letter-spacing:-0.035em;margin:0 0 28px;max-width:700px}
    p{font-size:28px;line-height:38px;font-weight:500;color:#8e8e8e;margin:0;max-width:620px}
    .foot{font-size:18px;font-weight:600;color:#4a4a4a}
  </style></head><body><div class="frame"><div class="rail">
    <div class="top"><div class="brand">ASTER</div><div class="tag">Sample OG image</div></div>
    <div><div class="tile"><i></i></div><h1>Sample open graph image.</h1><p>Replace this image and all dummy content before a public launch.</p></div>
    <div class="foot">1536 × 1024 · placeholder artwork</div>
  </div></div></body></html>`;
  await renderHtml(page, ogHtml, 1536, 1024, join(PUBLIC, "og-image.png"));

  await browser.close();
  console.log("Generated dummy assets in public/assets.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
