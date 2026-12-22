import { chromium } from "playwright-core";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const URL = process.env.URL || "http://localhost:5173/";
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

/* ————————————————————————— Desktop ————————————————————————— */
{
  console.log("\n== Desktop 1366×900 ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(3800);

  // 1. hero animation ended in filled state
  const bp = await page.evaluate(() => {
    const el = document.querySelector(".hero__line--2 .pour__liquid");
    return el ? getComputedStyle(el).backgroundPosition : "missing";
  });
  ok(!bp.startsWith("0% 140%") && bp !== "missing", "Hero liquid-fill animation completed", bp);

  // active fonts
  const fonts = await page.evaluate(() => ({
    playfair: document.fonts.check('600 20px "Playfair Display Variable"'),
    cormorant: document.fonts.check('italic 500 20px "Cormorant Garamond"'),
    inter: document.fonts.check('400 16px "Inter Variable"'),
  }));
  ok(fonts.playfair && fonts.cormorant && fonts.inter, "Self-hosted fonts loaded", JSON.stringify(fonts));

  // 2. before/after drag
  await instantScroll(page, "#perspective");
  await page.waitForTimeout(900);
  const before = await page.getAttribute(".ba__slider", "aria-valuenow");
  const box = await page.locator(".ba").boundingBox();
  await page.mouse.move(box.x + box.width * (Number(before) / 100), box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  const afterDrag = Number(await page.getAttribute(".ba__slider", "aria-valuenow"));
  const clipW = await page.evaluate(() => document.querySelector(".ba__pane--before").style.clipPath);
  ok(afterDrag < 35 && afterDrag > 15, "Before/After drag moves divider", `${before} → ${afterDrag} (${clipW})`);
  await page.locator(".ba__slider").focus();
  await page.keyboard.press("ArrowRight");
  const afterKey = Number(await page.getAttribute(".ba__slider", "aria-valuenow"));
  ok(afterKey === afterDrag + 4, "Before/After keyboard control (+4)", `${afterDrag} → ${afterKey}`);

  // 3. video plays in view, pauses on toggle
  await instantScroll(page, ".barfilm");
  await page.waitForTimeout(2200);
  const t1 = await page.evaluate(() => document.querySelector("video").currentTime);
  await page.waitForTimeout(700);
  let v = await page.evaluate(() => {
    const el = document.querySelector("video");
    return { paused: el.paused, t: +el.currentTime.toFixed(2), ready: el.readyState, muted: el.muted, loop: el.loop };
  });
  const advanced = v.t !== +t1.toFixed(2);
  ok(!v.paused && advanced && v.muted && v.loop, "Bar film autoplays muted in view", JSON.stringify(v) + ` t1=${t1.toFixed(2)}`);
  await page.click(".barfilm__btn");
  await page.waitForTimeout(300);
  const paused1 = await page.evaluate(() => document.querySelector("video").paused);
  ok(paused1 === true, "Bar film pause button works");
  await page.click(".barfilm__btn");
  await page.waitForTimeout(500);
  const paused2 = await page.evaluate(() => document.querySelector("video").paused);
  ok(paused2 === false, "Bar film play button works");

  // 4. pour game — pointer attempt
  await instantScroll(page, "#play");
  await page.waitForTimeout(1000);
  await page.evaluate(() => document.querySelector(".pour__btn").scrollIntoView({ block: "center" }));
  await page.waitForTimeout(400);
  const btn = await page.locator(".pour__btn").boundingBox();
  const readHud = () => page.evaluate(() => parseFloat(document.querySelector(".pour__hud-num").textContent));
  const msg = () => page.evaluate(() => document.querySelector(".pour__msg-main").textContent);

  await page.mouse.move(btn.x + btn.width / 2, btn.y + btn.height / 2);
  await page.mouse.down();
  let lvl = 0;
  for (let i = 0; i < 120; i++) {
    await page.waitForTimeout(25);
    lvl = await readHud();
    if (lvl >= 24.6) break;
  }
  await page.mouse.up();
  await page.waitForTimeout(250);
  let m = await msg();
  ok(m === "Right on 25.", "Pour game: pointer hold/release lands on 25", `level=${lvl}, msg="${m}"`);

  // attempt 2 — keyboard, overshoot
  await page.locator(".pour__btn").focus();
  await page.keyboard.down("Space");
  for (let i = 0; i < 160; i++) {
    await page.waitForTimeout(25);
    lvl = await readHud();
    if (lvl >= 27) break;
  }
  await page.keyboard.up("Space");
  await page.waitForTimeout(250);
  m = await msg();
  ok(m === "Over the mark.", "Pour game: keyboard reset & overshoot handled", `level=${lvl}, msg="${m}"`);

  // attempt 3 — too short
  await page.keyboard.down("Space");
  await page.waitForTimeout(900);
  await page.keyboard.up("Space");
  await page.waitForTimeout(250);
  lvl = await readHud();
  m = await msg();
  ok(m === "A little shy.", "Pour game: short pour handled", `level=${lvl}, msg="${m}"`);

  // 5. top bar nav + skin switching
  await instantScroll(page, "#place");
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-visible")), "Top bar appears after hero");
  await page.click('.topbar__nav a[href="#craft"]');
  await page.waitForTimeout(1400);
  const craftPos = await page.evaluate(() => ({ y: Math.round(window.scrollY), top: Math.round(document.getElementById("craft").getBoundingClientRect().top) }));
  ok(Math.abs(craftPos.top) < 90, "Top bar link scrolls to #craft", JSON.stringify(craftPos));

  await instantScroll(page, "#after-dark");
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-dark")), "Top bar switches to dark skin over dark chapter");
  await instantScroll(page, "#final");
  await page.waitForTimeout(700);
  ok(!(await page.evaluate(() => document.querySelector(".topbar").classList.contains("is-dark"))), "Top bar returns to light skin over final note");

  // 6. back to top
  ok(await page.evaluate(() => document.querySelector(".totop").classList.contains("is-visible")), "Floating back-to-top appears after scrolling");
  await page.click(".totop");
  await page.waitForTimeout(3200);
  ok((await page.evaluate(() => window.scrollY)) < 5, "Back-to-top returns to top");

  ok(errors.length === 0, "No console/page errors (desktop)", errors.join(" | "));
  await ctx.close();
}

/* ————————————————————————— Mobile ————————————————————————— */
{
  console.log("\n== Mobile 390×844 ==");
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(ov <= 0, "No horizontal overflow at 390px", `overflow=${ov}`);

  await instantScroll(page, "#craft");
  await page.waitForTimeout(700);
  await page.click(".topbar__index");
  await page.waitForTimeout(600);
  const openState = await page.evaluate(() => {
    const el = document.getElementById("site-index");
    return { open: el.classList.contains("is-open"), hidden: el.getAttribute("aria-hidden"), links: el.querySelectorAll("a").length, bodyOverflow: document.body.style.overflow };
  });
  ok(openState.open && openState.hidden === "false" && openState.links === 8 && openState.bodyOverflow === "hidden", "Index overlay opens with 8 entries & locks scroll", JSON.stringify(openState));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(600);
  ok(!(await page.evaluate(() => document.getElementById("site-index").classList.contains("is-open"))), "Escape closes index overlay");

  await page.click(".topbar__index");
  await page.waitForTimeout(500);
  await page.click('#site-index a[href="#serve"]');
  await page.waitForTimeout(1500);
  const serveTop = await page.evaluate(() => Math.round(document.getElementById("serve").getBoundingClientRect().top));
  const overlayClosed = await page.evaluate(() => !document.getElementById("site-index").classList.contains("is-open"));
  ok(overlayClosed && Math.abs(serveTop) < 90, "Index link scrolls to chapter and closes overlay", `serveTop=${serveTop}`);
  ok((await page.evaluate(() => document.body.style.overflow)) === "", "Body scroll restored after overlay closes");

  // before/after is stacked on phones: both panes visible, slider hidden
  await instantScroll(page, "#perspective");
  await page.waitForTimeout(900);
  const baMob = await page.evaluate(() => {
    const h = document.querySelector(".ba__handle");
    const b = document.querySelector(".ba__pane--before");
    const a = document.querySelector(".ba__pane--after");
    return {
      handleDisplay: getComputedStyle(h).display,
      beforeClip: getComputedStyle(b).clipPath,
      beforeH: Math.round(b.getBoundingClientRect().height),
      afterH: Math.round(a.getBoundingClientRect().height),
    };
  });
  ok(baMob.handleDisplay === "none" && baMob.beforeClip === "none" && baMob.beforeH > 150 && baMob.afterH > 150, "Before/After stacks into two readable panels on phones", JSON.stringify(baMob));

  // pour game via touch tap hold
  await instantScroll(page, "#play");
  await page.waitForTimeout(900);
  const bb = await page.locator(".pour__btn").boundingBox();
  await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2);
  await page.mouse.down();
  for (let i = 0; i < 120; i++) {
    await page.waitForTimeout(25);
    const l = await page.evaluate(() => parseFloat(document.querySelector(".pour__hud-num").textContent));
    if (l >= 24.4) break;
  }
  await page.mouse.up();
  await page.waitForTimeout(250);
  const mobMsg = await page.evaluate(() => document.querySelector(".pour__msg-main").textContent);
  ok(mobMsg === "Right on 25.", "Pour game works at phone width", `msg="${mobMsg}"`);
  ok(errors.length === 0, "No console/page errors (mobile)", errors.join(" | "));
  await ctx.close();
}

/* ————————————————————————— Responsive sweep + reduced motion ————————————————————————— */
{
  console.log("\n== Overflow sweep ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });
  for (const [w, h] of [[360, 780], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(500);
    const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(o <= 0, `No horizontal overflow @ ${w}×${h}`, `overflow=${o}`);
  }
  await ctx.close();
}

{
  console.log("\n== Reduced motion ==");
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });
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
      bgPos: liquid ? getComputedStyle(liquid).backgroundPosition : "",
      clipInset: clip ? getComputedStyle(clip).clipPath : "",
      hiddenReveal: hidden,
    };
  });
  ok(rm.anim === "none" && rm.hiddenReveal === 0 && rm.clipInset === "none", "Reduced motion: fills shown instantly, no reveal-hidden content", JSON.stringify(rm));
  await page.waitForTimeout(600);
  const vp = await page.evaluate(() => {
    const el = document.querySelector("video");
    return { paused: el.paused };
  });
  ok(vp.paused === true, "Reduced motion: bar film does not autoplay");
  await ctx.close();
}

await browser.close();
console.log(`\nRESULT: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
