import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const svg = await fetch("file:///workspace/public/favicon.svg").then((r) => r.text()).catch(() => null);
const html = `<!doctype html><html><body style="margin:0;background:#888">
<div style="display:flex;gap:16px;padding:16px;align-items:flex-end">
  <img src="/favicon.svg" width="16" height="16" />
  <img src="/favicon.svg" width="32" height="32" />
  <img src="/favicon.svg" width="64" height="64" />
  <img src="/favicon.svg" width="128" height="128" />
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 180 }, deviceScaleFactor: 2 });
await page.route("**/favicon.svg", async (route) => {
  const { readFileSync } = await import("node:fs");
  await route.fulfill({
    contentType: "image/svg+xml",
    body: readFileSync("/workspace/public/favicon.svg"),
  });
});
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: "/workspace/.grok/favicon-preview.png" });
await browser.close();
console.log("wrote favicon preview");
