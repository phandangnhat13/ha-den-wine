import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs";

const OUT = path.join(process.env.TEMP, "audit", "shots");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL = (process.env.URL || "http://localhost:5173/").replace(/#.*$/, "") + "#/articles/more-than-wine";
const W = parseInt(process.env.W || "1366", 10);
const H = parseInt(process.env.H || "900", 10);
const TAG = process.env.TAG || "desk";
const FULL = process.env.FULL !== "0";
const PER_SECTION = process.env.SECTIONS !== "0";

fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--hide-scrollbars"] });
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const logs = [];
page.on("console", (m) => {
  if (["error", "warning"].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`);
});
page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`));
page.on("requestfailed", (r) => logs.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`));

await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(3000);

const info = await page.evaluate(() => {
  const doc = document.documentElement;
  return {
    scrollW: doc.scrollWidth,
    clientW: doc.clientWidth,
    scrollH: doc.scrollHeight,
    sections: Array.from(document.querySelectorAll("main > section, footer")).map((s) => {
      const r = s.getBoundingClientRect();
      return `${s.id || s.className}: top=${Math.round(r.top + scrollY)} h=${Math.round(r.height)}`;
    }),
  };
});
console.log(JSON.stringify(info, null, 1));

await page.screenshot({ path: path.join(OUT, `${TAG}-hero.png`) });

const instant = async (sel) => {
  await page.evaluate((s) => {
    const el = s === "top" ? document.body : document.querySelector(s);
    if (s === "top") window.scrollTo({ top: 0, behavior: "instant" });
    else el.scrollIntoView({ behavior: "instant", block: "start" });
  }, sel);
  await page.waitForTimeout(1300);
};

if (PER_SECTION) {
  for (const id of ["place", "perspective", "craft", "after-dark", "serve", "road", "play", "final"]) {
    await instant(`#${id}`);
    await page.screenshot({ path: path.join(OUT, `${TAG}-${id}.png`) });
  }
}

if (FULL) {
  // walk down with instant scrolls so every reveal fires
  await page.evaluate(async () => {
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight;
    for (let y = 0; y <= max; y += vh * 0.6) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(OUT, `${TAG}-full.png`), fullPage: true });
  console.log("full saved");
}

console.log("logs:", logs.length ? logs.join("\n") : "none");
await browser.close();
