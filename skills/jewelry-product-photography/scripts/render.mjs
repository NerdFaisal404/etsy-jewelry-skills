// Render an HTML template to a square PNG for Etsy (default 3000 x 3000).
// Usage: node scripts/render.mjs <template.html> <out.png> [cssSize=1500] [scale=2]
// Setup once: npm i playwright && npx playwright install chromium
import { chromium } from "playwright";
import { resolve, dirname } from "node:path";
import { mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

const [, , input, output = "out.png", size = "1500", scale = "2"] = process.argv;
if (!input) {
  console.error("Usage: node scripts/render.mjs <template.html> <out.png> [cssSize] [scale]");
  process.exit(1);
}

mkdirSync(dirname(resolve(output)), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: Number(size), height: Number(size) },
  deviceScaleFactor: Number(scale),
});
await page.goto(pathToFileURL(resolve(input)).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: output, type: output.endsWith(".jpg") ? "jpeg" : "png" });
await browser.close();
console.log(`Saved ${output} (${Number(size) * Number(scale)} x ${Number(size) * Number(scale)} px)`);
