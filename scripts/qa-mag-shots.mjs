import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs";

const OUT = path.join(process.env.TEMP, "audit", "mag");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL = process.env.URL || "http://localhost:5173/";
const W = parseInt(process.env.W || "1440", 10);
const H = parseInt(process.env.H || "900", 10);
const TAG = process.env.TAG || "d";
const ONLY = process.env.ONLY || "";

const ROUTES = {
  home: "",
  categories: "categories",
  cats_travel: "categories?cat=Travel%20%26%20Regions",
  cats_search: "categories?q=cellar",
  article: "articles/inside-the-wine-cellar",
  about: "about",
  feature: "articles/more-than-wine",
  notfound: "articles/does-not-exist",
};

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--hide-scrollbars"] });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const logs = [];
page.on("console", (m) => { if (m.type() === "error") logs.push(`[error] ${m.text()}`); });
page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`));

for (const [name, route] of Object.entries(ROUTES)) {
  if (ONLY && name !== ONLY) continue;
  await page.goto(`${URL}#/${route}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  // trigger reveals
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.65;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  // make sure every reveal is settled before the full-page capture
  await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in")));
  await page.waitForTimeout(1400);
  const info = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    sh: document.documentElement.scrollHeight,
    title: document.title,
  }));
  console.log(name, JSON.stringify(info));
  await page.screenshot({ path: path.join(OUT, `${TAG}-${name}-full.png`), fullPage: true });
  await page.screenshot({ path: path.join(OUT, `${TAG}-${name}-top.png`) });
}
console.log("logs:", logs.length ? logs.join("\n") : "none");
await browser.close();
