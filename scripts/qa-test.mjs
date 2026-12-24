import { chromium } from "playwright-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL = process.env.URL || "http://localhost:5173/";
const FEATURE = `${URL}#/articles/more-than-wine`;
const browser = await chromium.launch({ executablePath: EDGE, headless: true });

let pass = 0;
let fail = 0;
const ok = (cond, name, extra = "") => {
  if (cond) {
    pass++;
    console.log(`  PASS  ${name}${extra ? " — " + extra : ""}`);
  } else {
    fail++;
    console.log(`  FAIL  ${name}${extra ? " — " + extra : ""}`);
  }
};

const instantScroll = (page, sel) =>
  page.evaluate((s) => {
    document.documentElement.style.scrollBehavior = "auto";
    const el = document.querySelector(s);
    if (s === "top") window.scrollTo(0, 0);
    else el.scrollIntoView({ block: "start" });
  }, sel);

const hashOf = (page) => page.evaluate(() => decodeURIComponent(location.hash));

/* ————————————————————————— 1 · Ha Den feature page ————————————————————————— */
{
  console.log("\n== Feature page: More than wine (desktop 1366×900) ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  await page.goto(FEATURE, { waitUntil: "networkidle" });
  await page.waitForTimeout(3800);

  // hero animation ended in filled state
  const bp = await page.evaluate(() => {
    const el = document.querySelector(".hero__line--2 .pour__liquid");
    return el ? getComputedStyle(el).backgroundPosition : "missing";
  });
  ok(!bp.startsWith("0% 140%") && bp !== "missing", "Feature: hero liquid-fill animation completed", bp);

  // shared chrome present on the feature route
  ok(
    (await page.locator(".site-hdr").count()) === 1 && (await page.locator(".site-footer, .site-ft").count()) === 1,
    "Feature: publication header and footer wrap the feature page",
  );
  ok(
    (await page.locator('.site-hdr__link.is-active').textContent())?.trim() === "More Than Wine",
    "Feature: main nav marks More Than Wine as active",
  );

  // active fonts
  const fonts = await page.evaluate(() => ({
    playfair: document.fonts.check('600 20px "Playfair Display Variable"'),
    cormorant: document.fonts.check('italic 500 20px "Cormorant Garamond"'),
    inter: document.fonts.check('400 16px "Inter Variable"'),
  }));
  ok(fonts.playfair && fonts.cormorant && fonts.inter, "Self-hosted fonts loaded", JSON.stringify(fonts));

  // before/after drag
  await instantScroll(page, "#perspective");
  await page.waitForTimeout(900);
  const before = await page.getAttribute(".ba__slider", "aria-valuenow");
  const box = await page.locator(".ba").boundingBox();
  await page.mouse.move(box.x + box.width * (Number(before) / 100), box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  const afterDrag = Number(await page.getAttribute(".ba__slider", "aria-valuenow"));
  ok(afterDrag < 35 && afterDrag > 15, "Feature: Before/After drag moves divider", `${before} → ${afterDrag}`);
  await page.locator(".ba__slider").focus();
  await page.keyboard.press("ArrowRight");
  const afterKey = Number(await page.getAttribute(".ba__slider", "aria-valuenow"));
  ok(afterKey === afterDrag + 4, "Feature: Before/After keyboard control (+4)", `${afterDrag} → ${afterKey}`);

  // video plays in view, pauses on toggle
  await instantScroll(page, ".barfilm");
  await page.waitForTimeout(2200);
  const t1 = await page.evaluate(() => document.querySelector(".barfilm__video").currentTime);
  await page.waitForTimeout(700);
  const v = await page.evaluate(() => {
    const el = document.querySelector(".barfilm__video");
    return { paused: el.paused, t: +el.currentTime.toFixed(2), ready: el.readyState, muted: el.muted, loop: el.loop };
  });
  ok(!v.paused && v.t !== +t1.toFixed(2) && v.muted && v.loop, "Feature: bar film autoplays muted in view", JSON.stringify(v));
  await page.click(".barfilm__btn");
  await page.waitForTimeout(300);
  ok(await page.evaluate(() => document.querySelector(".barfilm__video").paused), "Feature: bar film pause button works");
  await page.click(".barfilm__btn");
  await page.waitForTimeout(500);
  ok(!(await page.evaluate(() => document.querySelector(".barfilm__video").paused)), "Feature: bar film play button works");

  // workshop film in "In the making"
  await instantScroll(page, ".making");
  await page.waitForTimeout(1000);
  const wf0 = await page.evaluate(() => {
    const v = document.querySelector(".making__video");
    return v ? { paused: v.paused, src: v.currentSrc, poster: v.poster } : null;
  });
  ok(
    !!wf0 && wf0.paused === true && wf0.src.includes("workshop-process.mp4") && wf0.poster.includes("workshop-video-poster"),
    "Feature: workshop film present in “In the making”, paused by default with poster",
    JSON.stringify(wf0),
  );
  await page.click(".making__play");
  await page.waitForTimeout(2000);
  const wf1 = await page.evaluate(() => {
    const v = document.querySelector(".making__video");
    return { paused: v.paused, t: +v.currentTime.toFixed(2), dur: Math.round(v.duration || 0) };
  });
  ok(wf1.paused === false && wf1.t > 0.5 && wf1.dur >= 80, "Feature: workshop film plays on click (1:24 runtime)", JSON.stringify(wf1));
  await page.click(".making__play");
  await page.waitForTimeout(400);
  ok(await page.evaluate(() => document.querySelector(".making__video").paused === true), "Feature: workshop film pause button works");

  // brewing game — full three-scene playthrough
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    document.querySelector(".hg").scrollIntoView({ block: "center" });
    window.scrollBy(0, -84);
  });
  await page.waitForTimeout(900);
  ok(
    (await page.locator(".hg").count()) === 1 && (await page.locator(".hg-pill").count()) === 3,
    "Game: brewing game renders with 3 scene tabs",
  );
  const guide = () => page.evaluate(() => document.querySelector(".hg-guide").textContent.trim());

  // real pointer drag: grape cluster → basket
  const gBox = await page.locator('.hg-item[data-item="grape"]:visible').first().boundingBox();
  const bBox = await page.locator(".hg-basket-zone").boundingBox();
  await page.mouse.move(gBox.x + gBox.width / 2, gBox.y + gBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(bBox.x + bBox.width / 2, bBox.y + bBox.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(250);
  ok(
    (await page.locator(".hg-badge").textContent()).startsWith("1/3"),
    "Game: pointer drag moves a grape cluster into the basket",
    await page.locator(".hg-badge").textContent(),
  );

  // tap-select fallback for the remaining two clusters
  for (let i = 0; i < 2; i++) {
    await page.click('.hg-item[data-item="grape"]:visible');
    await page.click(".hg-basket-zone");
    await page.waitForTimeout(150);
  }
  ok(
    (await page.locator(".hg-badge").textContent()).startsWith("3/3") && (await guide()).includes("basket is full"),
    "Game: harvest completes and guides to the workshop door",
  );

  await page.click('.hg-item[data-item="basket"]');
  await page.click(".hg-door");
  await page.waitForTimeout(400);
  ok(await page.locator(".hg-card--sort").isVisible(), "Game: basket → door opens the grape-sorting modal");
  for (let i = 0; i < 5; i++) {
    await page.locator(".hg-sort-item:not(.is-removed):not(.hg-sort-item--good)").first().click();
    await page.waitForTimeout(90);
  }
  await page.waitForTimeout(1200);
  ok(
    (await page.locator(".hg-card--sort").count()) === 0 && (await page.locator('.hg-item[data-item="ws-basket"]').isVisible()),
    "Game: sorting 5 items releases the sorted basket",
  );

  await page.click('.hg-item[data-item="ws-basket"]');
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.click('.hg-item[data-item="wood"]');
  await page.click('.hg-zone[data-zone="stove-zone"]');
  ok(!(await page.locator(".hg-mini-btn").isDisabled()), "Game: firewood arms the boiler");
  await page.click(".hg-mini-btn");
  await page.waitForTimeout(1900);
  await page.click('.hg-item[data-item="yeast"]');
  await page.click('.hg-zone[data-zone="rice-cabinet"]');
  await page.waitForSelector(".hg-tempbar", { timeout: 2000 });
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
  await page.waitForTimeout(300);
  ok((await page.locator('.hg-item[data-item="mash"]').count()) === 1, "Game: temperature mini-game unlocks the fermented mash");
  await page.click('.hg-item[data-item="mash"]');
  await page.click('.hg-zone[data-zone="still-zone"]');
  await page.waitForSelector(".hg-card--popup", { timeout: 4000 });
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(300);
  await page.click('.hg-item[data-item="spirit"]');
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.waitForTimeout(3300);
  ok((await guide()).includes("Tap the Aging Drum"), "Game: aging runs and prompts to open the drum");
  await page.click('.hg-zone[data-zone="jar-zone"]');
  await page.waitForSelector(".hg-card--popup", { timeout: 3000 });
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(500);
  ok(
    await page.evaluate(() => !!document.querySelector(".hg-bar") && document.querySelector(".hg-pill.is-active").textContent.includes("Cocktail")),
    "Game: opening the drum enters the cocktail bar",
  );

  // mix a Crimson Sour (liquor + lime + honey + bitters)
  for (const ing of ["wine", "lime", "honey", "bitters"]) {
    await page.click(`.hg-item[data-ing="${ing}"]`);
    await page.click(".hg-glass-zone");
    await page.waitForTimeout(120);
  }
  ok((await page.locator(".hg-chip").count()) === 4, "Game: four ingredients land in the glass");
  await page.click(".hg-bar__btns .hg-btn--solid");
  await page.waitForSelector(".hg-card--popup", { timeout: 3000 });
  ok((await page.locator(".hg-card--popup h3").textContent()).includes("Crimson Sour"), "Game: shake & serve matches the Crimson Sour recipe");
  await page.click(".hg-card--popup .hg-btn--solid");
  await page.waitForTimeout(400);
  ok((await page.locator(".hg-tab.is-unlocked").count()) === 1, "Game: recipe unlocks in the recipe book");
  await page.locator(".hg-tab").nth(1).click();
  await page.waitForTimeout(200);
  ok((await page.locator(".hg-slot").count()) === 4, "Game: locked recipes show ingredient slots");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  ok((await page.locator(".hg-card--recipe").count()) === 0, "Game: Escape closes the recipe book");

  await page.locator(".hg-ctrl").nth(1).click();
  await page.waitForTimeout(300);
  ok((await page.locator(".hg-card--narrow h3").textContent()) === "Game paused", "Game: pause modal opens");
  await page.locator(".hg-card--narrow .hg-btn--solid").click();
  await page.waitForTimeout(300);
  ok((await page.locator(".hg-modal").count()) === 0, "Game: resume closes the pause modal");

  // reading bar nav + skin switching
  await instantScroll(page, "#place");
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-visible")), "Feature: reading bar appears after hero");
  await page.click('.topbar__nav a[href="#craft"]');
  await page.waitForTimeout(1400);
  const craftPos = await page.evaluate(() => ({ y: Math.round(window.scrollY), top: Math.round(document.getElementById("craft").getBoundingClientRect().top) }));
  ok(craftPos.top > 100 && craftPos.top < 220, "Feature: reading-bar link scrolls to #craft below the header", JSON.stringify(craftPos));
  await instantScroll(page, "#after-dark");
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-dark")), "Feature: reading bar switches to dark skin over dark chapter");
  await instantScroll(page, "#final");
  await page.waitForTimeout(700);
  ok(!(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-dark"))), "Feature: reading bar returns to light skin over final note");
  ok(await page.evaluate(() => document.querySelector(".totop").classList.contains("is-visible")), "Back-to-top appears after scrolling");
  await page.click(".totop");
  await page.waitForTimeout(3200);
  ok((await page.evaluate(() => window.scrollY)) < 5, "Back-to-top returns to top");

  ok(errors.length === 0, "No console/page errors (feature desktop)", errors.join(" | "));
  await ctx.close();
}

/* ————————————————————————— 2 · Magazine pages (desktop) ————————————————————————— */
{
  console.log("\n== Magazine pages (desktop 1440×900) ==");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  // —— Homepage ——
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  ok((await page.title()).includes("Brewspaper"), "Home: document title set", await page.title());
  ok(
    (await page.locator(".home-ad__banner").isVisible()) &&
      (await page.locator(".home-ad__label").textContent()) === "Advertisement" &&
      (await page.locator(".home-ad__banner img").evaluate((el) => el.complete && el.naturalWidth >= 700)),
    "Home: advertisement banner (qc.jpg) sits above the hero with its label",
  );
  ok((await page.locator(".home-hero__title").textContent())?.replace(/\s+/g, " ").trim() === "More than wine", "Home: hero presents the Ha Den feature");
  ok(
    (await page.locator(".home-latest .card").count()) === 5 && (await page.locator(".latest-grid .card--lead").count()) === 1,
    "Home: latest stories grid renders lead + 4 cards",
  );
  ok(
    (await page.locator(".picks-feature").count()) === 1 && (await page.locator(".picks-list .pick-row").count()) === 3,
    "Home: editor's picks shows feature + 3 picks",
  );
  ok((await page.locator(".cat-tab").count()) === 7, "Home: category highlights has 7 working wine tabs");
  const panelFirst = await page.locator(".cat-panel .card").count();
  await page.locator(".cat-tab", { hasText: "Travel & Regions" }).click();
  await page.waitForTimeout(250);
  const panelTravel = await page.locator(".cat-panel .card").count();
  const panelName = await page.locator(".cat-panel__name").textContent();
  ok(panelName === "Travel & Regions" && panelTravel !== panelFirst && panelTravel === 1, "Home: category tab swaps the preview", `${panelFirst} → ${panelTravel} (${panelName})`);
  await page.locator(".cat-panel__intro .btn").click();
  await page.waitForTimeout(500);
  ok((await hashOf(page)).includes("/categories?cat=Travel"), "Home: “View all Travel & Regions” opens the filtered Categories page", await hashOf(page));

  // —— Categories page: filters + search + empty state ——
  await page.goto(`${URL}#/categories`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  ok((await page.locator(".cats-grid .card").count()) === 9, "Categories: all 9 stories listed", String(await page.locator(".cats-grid .card").count()));
  ok((await page.locator(".cat-chip").count()) === 8, "Categories: All + 7 wine category filters");
  await page.locator(".cat-chip", { hasText: "Winemaking" }).click();
  await page.waitForTimeout(300);
  ok((await page.locator(".cats-grid .card").count()) === 2 && (await hashOf(page)).includes("cat=Winemaking"), "Categories: category filter narrows to Winemaking (2 stories)", await hashOf(page));
  await page.locator(".cat-chip", { hasText: "Travel & Regions" }).click();
  await page.waitForTimeout(300);
  ok((await page.locator(".cats-grid .card").count()) === 1, "Categories: switching category shows Travel & Regions (1 story)");
  await page.fill("#cats-q", "harvest");
  await page.waitForTimeout(350);
  ok((await page.locator(".cats-empty").isVisible()) && (await page.locator(".cats-empty h2").textContent()) === "No stories found", "Categories: empty state appears when nothing matches");
  await page.locator(".cats-empty .btn").click();
  await page.waitForTimeout(350);
  ok((await page.locator(".cats-grid .card").count()) === 9 && (await page.inputValue("#cats-q")) === "", "Categories: clear filters restores all stories");
  await page.fill("#cats-q", "cellar");
  await page.waitForTimeout(350);
  const searchCount = await page.locator(".cats-grid .card").count();
  const searchFirst = await page.locator(".cats-grid .card__title").first().textContent();
  ok(searchCount >= 1 && /Cellar/i.test(searchFirst ?? ""), "Categories: search “cellar” puts the cellar story first", `${searchCount} results · first: ${searchFirst}`);
  ok((await hashOf(page)).includes("q=cellar"), "Categories: search is reflected in the URL");
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  ok((await page.locator(".cats-grid .card").count()) >= 1 && (await page.inputValue("#cats-q")) === "cellar", "Categories: filters survive a page refresh (hash routing)");
  await page.locator(".cats-search__clear").click();
  await page.waitForTimeout(300);

  // —— Article detail page (open from a card) ——
  await page.locator(".cats-grid .card__title a", { hasText: "Inside the Wine Cellar" }).click();
  await page.waitForTimeout(700);
  ok((await hashOf(page)).includes("/articles/inside-the-wine-cellar"), "Article: card opens its detail page", await hashOf(page));
  ok((await page.locator(".article__title").textContent())?.includes("Inside the Wine Cellar"), "Article: headline rendered");
  ok((await page.locator(".pill--sample").textContent()) === "Editorial sample", "Article: sample label shown");
  const bodyLen = await page.evaluate(() => document.querySelector(".article__body")?.textContent?.length ?? 0);
  ok((await page.locator(".article__body > p").count()) >= 5 && bodyLen > 1200, "Article: full body text present", `${await page.locator(".article__body > p").count()} paragraphs · ${bodyLen} chars`);
  ok((await page.locator(".article__body .art-h2").count()) >= 3, "Article: section headings present");
  ok((await page.locator(".art-quote").count()) >= 1 && (await page.locator(".art-fig").count()) >= 1, "Article: pull quote and inline figure present");
  ok((await page.locator(".art-fig figcaption").count()) >= 1 && (await page.locator(".article__hero figcaption").count()) === 1, "Article: captions on hero and inline figure");
  ok((await page.locator(".photo-credit").count()) >= 2, "Article: photographer / licence credits shown under photos", String(await page.locator(".photo-credit").count()));
  ok((await page.locator(".article__sources li").count()) >= 2, "Article: sources & further reading listed");
  ok(await page.locator(".article__hero-media img").evaluate((el) => el.complete && el.naturalWidth > 800), "Article: hero photograph loads as a real image");
  ok((await page.locator(".related .card").count()) === 3, "Article: three related stories");
  ok((await page.locator(".art-neighbours .art-neighbour").count()) === 2, "Article: previous / next navigation present");
  ok((await page.locator(".article__back").textContent())?.includes("Back to categories"), "Article: back to categories link present");
  const titleA = await page.locator(".article__title").textContent();
  await page.locator(".art-neighbour:not(.art-neighbour--next)").click();
  await page.waitForTimeout(700);
  const titleB = await page.locator(".article__title").textContent();
  ok(titleA !== titleB, "Article: previous-story link loads another article", `${titleA} → ${titleB}`);
  ok((await page.evaluate(() => window.scrollY)) < 5, "Article: navigation resets scroll to top");
  // related card → another article
  await page.locator(".related .card__title a").first().click();
  await page.waitForTimeout(700);
  ok((await page.locator(".article__title").isVisible()) && (await page.locator(".article__body > p").count()) >= 5, "Article: related card opens a story");
  await page.locator(".article__back").click();
  await page.waitForTimeout(600);
  ok((await hashOf(page)).includes("/categories") && (await page.locator(".cats-grid").isVisible()), "Article: back link returns to Categories");

  // —— Header search overlay ——
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.click(".site-hdr__icon-btn");
  await page.waitForTimeout(300);
  ok(await page.locator(".search-panel").isVisible(), "Search: overlay opens from header");
  await page.fill(".search-panel input", "harvest");
  await page.waitForTimeout(250);
  const resCount = await page.locator(".search-results__item").count();
  const resFirst = await page.locator(".search-results__item").first().textContent();
  ok(resCount >= 1 && /Grape Harvest/i.test(resFirst ?? ""), "Search: typing lists matching stories", `${resCount} results · first: ${resFirst?.slice(0, 60)}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  ok((await page.locator(".search-panel").count()) === 0, "Search: Escape closes the overlay");
  await page.click(".site-hdr__icon-btn");
  await page.waitForTimeout(250);
  await page.locator(".search-panel__chip", { hasText: "Cellar" }).click();
  await page.waitForTimeout(250);
  ok(/Cellar/i.test((await page.locator(".search-results__item").first().textContent()) ?? ""), "Search: suggestion chip fills the query");
  await page.press(".search-panel input", "Enter");
  await page.waitForTimeout(600);
  ok((await hashOf(page)).includes("/categories?q=Cellar") && (await page.locator(".cats-grid .card").count()) >= 1, "Search: Enter opens Categories with the query applied", await hashOf(page));
  ok(await page.locator(".search-panel").count() === 0, "Search: navigating closes the overlay");
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.click(".site-hdr__icon-btn");
  await page.fill(".search-panel input", "zzzzqq");
  await page.waitForTimeout(250);
  ok(await page.locator(".search-panel__empty").isVisible(), "Search: empty query result shows a helpful message");
  await page.keyboard.press("Escape");

  // —— Newsletter (mock) ——
  await page.locator(".newsletter").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.click(".newsletter__btn");
  await page.waitForTimeout(200);
  ok((await page.locator(".newsletter__msg.is-error").count()) === 1 && (await page.getAttribute(".newsletter__row input", "aria-invalid")) === "true", "Newsletter: empty submit shows validation error");
  await page.fill(".newsletter__row input", "not-an-email");
  await page.click(".newsletter__btn");
  await page.waitForTimeout(200);
  ok((await page.locator(".newsletter__msg.is-error").count()) === 1, "Newsletter: malformed address rejected");
  await page.fill(".newsletter__row input", "reader@example.com");
  await page.click(".newsletter__btn");
  await page.waitForTimeout(200);
  ok((await page.locator(".newsletter__msg.is-success").count()) === 1 && (await page.inputValue(".newsletter__row input")) === "", "Newsletter: valid address shows the demo success state");

  // —— Every sample article opens with real body content ——
  const SLUGS = [
    "the-art-of-the-grape-harvest",
    "inside-the-wine-cellar",
    "learning-to-taste-wine",
    "worlds-great-wine-regions",
    "story-behind-the-bottle",
    "from-grape-to-glass",
    "beyond-the-wine-glass",
    "future-of-sustainable-winemaking",
  ];
  let brokenSlugs = [];
  for (const slug of SLUGS) {
    await page.goto(`${URL}#/articles/${slug}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(350);
    const info = await page.evaluate(() => {
      const img = document.querySelector(".article__hero-media img");
      return {
        title: document.querySelector(".article__title")?.textContent ?? "",
        h2: document.querySelectorAll(".article__body .art-h2").length,
        p: document.querySelectorAll(".article__body > p").length,
        text: document.querySelector(".article__body")?.textContent?.length ?? 0,
        quote: document.querySelectorAll(".art-quote").length,
        figs: document.querySelectorAll(".art-fig img").length,
        credits: document.querySelectorAll(".photo-credit").length,
        heroLoaded: img ? img.complete && img.naturalWidth > 600 : false,
        sources: document.querySelectorAll(".article__sources li").length,
      };
    });
    if (!info.title || info.h2 < 3 || info.p < 5 || info.text < 1100 || info.quote < 1 || info.figs < 1 || info.credits < 2 || !info.heroLoaded || info.sources < 2)
      brokenSlugs.push(`${slug}:${JSON.stringify(info)}`);
  }
  ok(brokenSlugs.length === 0, "Articles: all 8 wine stories open with photos, credits, headings, quotes, sources", brokenSlugs.join(" | "));

  // —— About page ——
  await page.goto(`${URL}#/about`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  ok((await page.locator(".page-title").textContent())?.includes("independent journal"), "About: headline rendered");
  ok((await page.locator(".about-cats li").count()) === 7, "About: seven wine sections listed");
  ok((await page.locator(".value-card").count()) === 4, "About: four editorial values");
  await page.locator(".about-team").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  const teamNames = await page.locator(".team-card strong").allTextContents();
  const teamImgs = await page.locator(".team-card__photo img").evaluateAll((els) => els.map((el) => el.complete && el.naturalWidth > 150));
  ok(
    (await page.locator(".team-card").count()) === 6 &&
      teamImgs.length === 6 &&
      teamImgs.every(Boolean) &&
      ["Lương Khánh Ngọc", "Nguyễn Ngọc Quyên", "Nguyễn Thu Linh", "Vũ Quỳnh Chi", "Đỗ Anh Đức", "Nguyễn Đỗ Vi Thảo"].every((n) => teamNames.includes(n)),
    "About: editorial team shows the 6 supplied portraits with their names",
    JSON.stringify(teamNames),
  );
  const contactText = (await page.locator(".about-contact__list").textContent()) ?? "";
  ok(
    contactText.includes("class6group8term127@gmail.com") && contactText.includes("144 Đ. Xuân Thủy, Cầu Giấy, Hà Nội"),
    "About: supplied contact email and Hà Nội address shown",
  );

  // —— Not found + direct load/refresh ——
  await page.goto(`${URL}#/articles/not-a-real-story`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  ok(await page.locator(".notfound h1").isVisible(), "404: unknown article shows the not-found page");
  await page.goto(`${URL}#/articles/learning-to-taste-wine`, { waitUntil: "networkidle" });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  ok((await page.locator(".article__title").textContent())?.includes("Learning to Taste Wine"), "Routing: direct load + refresh of an article URL works");
  await page.locator(".site-hdr__nav a", { hasText: "Home" }).click();
  await page.waitForTimeout(500);
  ok((await page.locator(".home-hero__title").count()) === 1 && (await page.locator(".site-hdr__link.is-active").textContent())?.trim() === "Home", "Nav: Home link returns to the homepage and marks it active");

  ok(errors.length === 0, "No console/page errors (magazine desktop)", errors.join(" | "));
  await ctx.close();
}

/* ————————————————————————— 3 · Mobile ————————————————————————— */
{
  console.log("\n== Mobile 390×844 ==");
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  // feature page mobile checks (reading-bar index, stacked comparator, game)
  await page.goto(FEATURE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  ok((await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0, "Mobile: feature page has no horizontal overflow");

  await instantScroll(page, "#craft");
  await page.waitForTimeout(700);
  await page.click(".topbar__index");
  await page.waitForTimeout(600);
  const openState = await page.evaluate(() => {
    const el = document.getElementById("site-index");
    return { open: el.classList.contains("is-open"), hidden: el.getAttribute("aria-hidden"), links: el.querySelectorAll("a").length, bodyOverflow: document.body.style.overflow };
  });
  ok(openState.open && openState.hidden === "false" && openState.links === 8 && openState.bodyOverflow === "hidden", "Mobile: feature index overlay opens with 8 chapters & locks scroll", JSON.stringify(openState));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(600);
  ok(!(await page.evaluate(() => document.getElementById("site-index").classList.contains("is-open"))), "Mobile: Escape closes feature index overlay");
  await page.click(".topbar__index");
  await page.waitForTimeout(500);
  await page.click('#site-index a[href="#serve"]');
  await page.waitForTimeout(1500);
  const serveTop = await page.evaluate(() => Math.round(document.getElementById("serve").getBoundingClientRect().top));
  ok(Math.abs(serveTop - 124) < 24, "Mobile: index link scrolls to chapter below the headers", `serveTop=${serveTop}`);
  ok((await page.evaluate(() => document.body.style.overflow)) === "", "Mobile: body scroll restored after overlay closes");

  await instantScroll(page, "#perspective");
  await page.waitForTimeout(900);
  const baMob = await page.evaluate(() => {
    const h = document.querySelector(".ba__handle");
    const b = document.querySelector(".ba__pane--before");
    const a = document.querySelector(".ba__pane--after");
    return { handleDisplay: getComputedStyle(h).display, beforeClip: getComputedStyle(b).clipPath, beforeH: Math.round(b.getBoundingClientRect().height), afterH: Math.round(a.getBoundingClientRect().height) };
  });
  ok(baMob.handleDisplay === "none" && baMob.beforeClip === "none" && baMob.beforeH > 150 && baMob.afterH > 150, "Mobile: Before/After stacks into two readable panels", JSON.stringify(baMob));

  await instantScroll(page, "#play");
  await page.waitForTimeout(900);
  const gameMob = await page.evaluate(() => {
    const r = document.querySelector(".hg").getBoundingClientRect();
    return { w: Math.round(r.width), pills: document.querySelectorAll(".hg-pill").length };
  });
  ok(gameMob.pills === 3 && gameMob.w <= 390, "Mobile: brewing game fits phone width", JSON.stringify(gameMob));
  await page.locator(".hg-pill").nth(2).scrollIntoViewIfNeeded();
  await page.locator(".hg-pill").nth(2).click();
  await page.waitForTimeout(300);
  ok(await page.locator(".hg-bar").isVisible(), "Mobile: game scene tab switches to the cocktail bar");
  await page.locator(".hg-ctrl").first().click();
  await page.waitForTimeout(400);
  ok(await page.locator(".hg-card--recipe").isVisible(), "Mobile: recipe book opens at phone width");
  await page.locator(".hg-close").click();
  await page.waitForTimeout(300);
  ok((await page.locator(".hg-card--recipe").count()) === 0, "Mobile: recipe book closes at phone width");

  // magazine pages on mobile
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  ok((await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0, "Mobile: homepage has no horizontal overflow");
  ok(!(await page.locator(".site-hdr__nav").isVisible()), "Mobile: desktop nav hidden, menu button shown");
  await page.click(".site-hdr__burger");
  await page.waitForTimeout(400);
  ok((await page.locator(".mnav").isVisible()) && (await page.locator(".mnav__link").count()) === 4, "Mobile: menu opens with 4 main links");
  await page.locator(".mnav__link", { hasText: "Categories" }).click();
  await page.waitForTimeout(600);
  ok((await hashOf(page)).includes("/categories") && (await page.locator(".mnav").count()) === 0, "Mobile: menu link navigates and closes the menu");
  await page.click(".site-hdr__burger");
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  ok((await page.locator(".mnav").count()) === 0, "Mobile: Escape closes the menu");
  await page.click(".site-hdr__burger");
  await page.waitForTimeout(300);
  await page.click(".mnav__search");
  await page.waitForTimeout(400);
  ok(await page.locator(".search-panel").isVisible(), "Mobile: search opens from the menu");
  await page.keyboard.press("Escape");

  // categories mobile: chips usable + empty state
  await page.goto(`${URL}#/categories`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.locator(".cat-chip", { hasText: "Design & Heritage" }).click();
  await page.waitForTimeout(300);
  ok((await page.locator(".cats-grid .card").count()) === 1, "Mobile: category chip filters stories");
  await page.goto(`${URL}#/articles/the-art-of-the-grape-harvest`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  ok((await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0 && (await page.locator(".article__title").isVisible()), "Mobile: article page renders without overflow");
  await page.goto(`${URL}#/about`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  ok((await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0, "Mobile: about page renders without overflow");

  ok(errors.length === 0, "No console/page errors (mobile)", errors.join(" | "));
  await ctx.close();
}

/* ————————————————————————— 4 · Responsive sweep ————————————————————————— */
{
  console.log("\n== Overflow sweep across routes ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const routes = ["", "categories", "about", "articles/the-art-of-the-grape-harvest", "articles/more-than-wine"];
  for (const [w, h] of [[360, 780], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width: w, height: h });
    let worst = 0;
    let worstRoute = "";
    for (const r of routes) {
      await page.goto(`${URL}#/${r}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > worst) {
        worst = o;
        worstRoute = r || "home";
      }
    }
    ok(worst <= 0, `No horizontal overflow @ ${w}×${h} (5 routes)`, worst > 0 ? `worst=${worst} on ${worstRoute}` : "");
  }
  await ctx.close();
}

/* ————————————————————————— 5 · Reduced motion ————————————————————————— */
{
  console.log("\n== Reduced motion ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(FEATURE, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const rm = await page.evaluate(() => {
    const liquid = document.querySelector(".hero__line--2 .pour__liquid");
    const clip = document.querySelector(".story__photo img");
    const hidden = Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => {
      const cs = getComputedStyle(el);
      return cs.opacity === "0" || cs.clipPath.includes("100%");
    }).length;
    return {
      anim: liquid ? getComputedStyle(liquid).animationName : "missing",
      clipInset: clip ? getComputedStyle(clip).clipPath : "",
      hiddenReveal: hidden,
    };
  });
  ok(rm.anim === "none" && rm.hiddenReveal === 0 && rm.clipInset === "none", "Reduced motion: feature fills shown instantly, no hidden reveals", JSON.stringify(rm));
  await page.waitForTimeout(600);
  ok(await page.evaluate(() => document.querySelector(".barfilm__video").paused === true), "Reduced motion: bar film does not autoplay");
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const homeHidden = await page.evaluate(
    () =>
      Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => {
        const cs = getComputedStyle(el);
        return cs.opacity === "0";
      }).length,
  );
  ok(homeHidden === 0, "Reduced motion: homepage content visible without scrolling", `hidden=${homeHidden}`);
  await ctx.close();
}

await browser.close();
console.log(`\nRESULT: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
