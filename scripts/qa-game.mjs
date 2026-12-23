import { chromium } from "playwright-core";
import path from "node:path";
import fs from "node:fs";

const OUT = path.join(process.env.TEMP, "audit", "shots");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL = (process.env.URL || "http://localhost:5173/").replace(/#.*$/, "") + "#/articles/more-than-wine";
const W = parseInt(process.env.W || "1366", 10);
const H = parseInt(process.env.H || "900", 10);
const TAG = process.env.TAG || "game";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ["--hide-scrollbars"] });
const ctx = await browser.newContext({ viewport: { width: W, height: H } });
const page = await ctx.newPage();
const logs = [];
page.on("console", (m) => { if (m.type() === "error") logs.push(`[error] ${m.text()}`); });
page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`));

await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1500);
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  document.querySelector("#play").scrollIntoView({ block: "start" });
});
await page.waitForTimeout(1200);
// reveal everything inside the play section
await page.evaluate(() => document.querySelectorAll(".play [data-reveal]").forEach((el) => el.classList.add("is-in")));
await page.waitForTimeout(400);
const shot = async (name) => {
  await page.evaluate(() => document.querySelector(".play .play__labels").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, `${TAG}-${name}.png`) });
};
await shot("garden");

const mode = process.env.MODE || "tour";
if (mode === "tour") {
  // 1. harvest via tap-select
  await page.click('.hg-item[data-item="grape"]:visible');
  await page.click(".hg-basket-zone");
  await page.click('.hg-item[data-item="grape"]:visible');
  await page.click(".hg-basket-zone");
  await page.click('.hg-item[data-item="grape"]:visible');
  await page.click(".hg-basket-zone");
  await page.waitForTimeout(300);
  await shot("garden-full");
  // 2. basket to door
  await page.click('.hg-item[data-item="basket"]');
  await page.click(".hg-door");
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, `${TAG}-sort.png`) });
  // sort: click 5 non-good items
  for (let i = 0; i < 6; i++) {
    const items = await page.locator(".hg-sort-item:not(.is-removed):not(.hg-sort-item--good)").count();
    if (items === 0) break;
    await page.locator(".hg-sort-item:not(.is-removed):not(.hg-sort-item--good)").first().click();
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(OUT, `${TAG}-workshop.png`) });
  // ws-basket -> jar
  await page.click('.hg-item[data-item="ws-basket"]');
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.waitForTimeout(300);
  // wood -> stove, stoke
  await page.click('.hg-item[data-item="wood"]');
  await page.click('.hg-zone[data-zone="stove-zone"]');
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, `${TAG}-workshop-blow.png`) });
  await page.click(".hg-mini-btn");
  await page.waitForTimeout(1900);
  // yeast -> rice steamer -> temp modal
  await page.click('.hg-item[data-item="yeast"]');
  await page.click('.hg-zone[data-zone="rice-cabinet"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, `${TAG}-temp.png`) });
  // wait for green band, then lock in the same frame
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        const tick = () => {
          const el = document.querySelector(".hg-temp-pointer");
          const left = el ? parseFloat(el.style.left) : 0;
          if (left >= 44 && left <= 52) {
            document.querySelector(".hg-card .hg-btn--solid").click();
            resolve(true);
            return;
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
  await page.waitForTimeout(400);
  // mash -> still, wait for popup
  await page.click('.hg-item[data-item="mash"]');
  await page.click('.hg-zone[data-zone="still-zone"]');
  await page.waitForTimeout(700);
  await shot("workshop-distill");
  await page.waitForSelector(".hg-card--popup", { timeout: 4000 });
  await page.screenshot({ path: path.join(OUT, `${TAG}-popup.png`) });
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(300);
  // spirit -> jar, aging
  await page.click('.hg-item[data-item="spirit"]');
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `${TAG}-aging.png`) });
  await page.waitForTimeout(2400);
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.waitForSelector(".hg-card--popup", { timeout: 4000 });
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(600);
  await shot("bar");
  // mix a Crimson Sour
  for (const ing of ["wine", "lime", "honey", "bitters"]) {
    await page.click(`.hg-item[data-ing="${ing}"]`);
    await page.click(".hg-glass-zone");
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(400);
  await shot("bar-mixed");
  await page.click(".hg-bar__btns .hg-btn--solid");
  await page.waitForSelector(".hg-card--popup", { timeout: 4000 });
  await page.screenshot({ path: path.join(OUT, `${TAG}-popup-cocktail.png`) });
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, `${TAG}-recipe.png`) });
  // unlocked tab view
  await page.locator(".hg-tab").nth(1).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `${TAG}-recipe-locked.png`) });
  await page.locator(".hg-close").click();
  await page.waitForTimeout(300);
  // pause modal
  await page.locator(".hg-ctrl").nth(1).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, `${TAG}-pause.png`) });
}
console.log("logs:", logs.length ? logs.join("\n") : "none");
await browser.close();
