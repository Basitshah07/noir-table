/**
 * NOIR TABLE QA harness (Phase F/G). Run against a production server:
 *   npm run build && npx next start -p 3100
 *   node scripts/qa.mjs                 # full matrix + final screenshots
 *   QA_TEMP=1 node scripts/qa.mjs       # empty-category + closed-day checks
 * Env: BASE_URL (default http://localhost:3100), QA_SCREENSHOTS=0 to skip shots.
 */
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const TEMP = process.env.QA_TEMP === "1";
const SHOTS = process.env.QA_SCREENSHOTS !== "0" && !TEMP;
const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: String(detail) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

function chromiumPath() {
  const root = join(homedir(), ".cache/ms-playwright");
  if (!existsSync(root)) return undefined;
  for (const dir of readdirSync(root).sort().reverse()) {
    for (const rel of [
      "chrome-linux/chrome",
      "chrome-linux64/chrome",
      "chrome-headless-shell-linux64/chrome-headless-shell",
    ]) {
      const p = join(root, dir, rel);
      if (existsSync(p)) return p;
    }
  }
  return undefined;
}

const browser = await chromium.launch({ executablePath: chromiumPath() });

async function newPage({ width = 1440, height = 900, clock = null, reducedMotion = null } = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    timezoneId: "Asia/Karachi",
    ...(reducedMotion ? { reducedMotion } : {}),
  });
  const page = await context.newPage();
  const errors = { console: [], page: [], failed: [], badStatus: [] };
  page.on("console", (m) => { if (m.type() === "error") errors.console.push(m.text()); });
  page.on("pageerror", (e) => errors.page.push(String(e)));
  page.on("requestfailed", (r) => errors.failed.push(`${r.url()} ${r.failure()?.errorText ?? ""}`));
  page.on("response", (r) => { if (r.status() >= 400) errors.badStatus.push(`${r.status()} ${r.url()}`); });
  if (clock) await page.clock.setFixedTime(new Date(clock));
  page.errors = errors;
  page.ctx = context;
  return page;
}

async function goto(page, path = "/") {
  await page.goto(BASE + path, { waitUntil: "load" });
  await page.waitForTimeout(350);
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 350) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 200));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}
const overflow = (page) =>
  page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }));

/* ---------------- TEMP mode: empty category + closed day ---------------- */
if (TEMP) {
  const page = await newPage({ width: 1280, clock: "2026-12-21T13:00:00+05:00" }); // Monday
  await goto(page);
  await page.locator("#menu").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Beverages", exact: true }).click();
  await page.waitForTimeout(300);
  const menuText = await page.locator("#menu").innerText();
  check("TEMP empty category renders empty-state", /No items in this category yet/.test(menuText));
  await page.screenshot({ path: "/tmp/qa-temp-empty-menu.png" });

  await page.locator("#hours").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const hoursText = await page.locator("#hours").innerText();
  check("TEMP closed Monday row shows Closed", /Monday[\s\S]{0,40}Closed/.test(hoursText), hoursText.split("\n").slice(0, 14).join(" | "));
  check("TEMP closed-day badge says opens tomorrow", /Closed now · opens tomorrow at 12:00 PM/.test(hoursText));
  await page.screenshot({ path: "/tmp/qa-temp-closed-day.png" });

  // Reservation on closed Monday must error on time field.
  await page.locator("#reservation").scrollIntoViewIfNeeded();
  await page.fill("#reservation-name", "Ayesha Khan");
  await page.fill("#reservation-phone", "0300 1234567");
  await page.fill("#reservation-email", "ayesha@example.com");
  await page.fill("#reservation-date", "2026-12-21");
  await page.fill("#reservation-time", "19:00");
  await page.getByRole("button", { name: "Request Reservation" }).click();
  await page.waitForTimeout(300);
  const timeErr = await page.locator("#reservation-time-error").innerText().catch(() => "");
  check("TEMP reservation on closed day rejected", /closed on Mondays/.test(timeErr), timeErr);
  check("TEMP zero console/page errors", page.errors.console.length + page.errors.page.length === 0,
    [...page.errors.console, ...page.errors.page].join("; "));
  await page.ctx.close();
  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(`\nTEMP QA: ${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
}

/* ---------------- 1. Responsive matrix ---------------- */
const widths = [320, 375, 430, 768, 1024, 1440];
for (const width of widths) {
  const page = await newPage({ width, height: width < 768 ? 800 : 900 });
  await goto(page);
  await scrollThrough(page);
  const o = await overflow(page);
  check(`responsive ${width}px no horizontal overflow`,
    o.scrollWidth <= o.innerWidth && o.bodyScrollWidth <= o.innerWidth + 1,
    `scrollWidth=${o.scrollWidth} innerWidth=${o.innerWidth}`);
  const nav = await page.evaluate(() => {
    const burger = document.querySelector('button[aria-controls="mobile-menu"]');
    const primary = document.querySelector('nav[aria-label="Primary"]');
    const vis = (el) => !!el && getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0;
    return { burger: vis(burger), primary: vis(primary) };
  });
  check(`responsive ${width}px nav mode`, width < 1024 ? nav.burger && !nav.primary : nav.primary && !nav.burger,
    JSON.stringify(nav));
  const hero = await page.evaluate(() => {
    const h1 = document.querySelector("h1").getBoundingClientRect();
    return { left: h1.left, right: h1.right, width: h1.width, vw: window.innerWidth };
  });
  check(`responsive ${width}px hero headline inside viewport`,
    hero.left >= 0 && hero.right <= hero.vw + 1, JSON.stringify(hero));
  check(`responsive ${width}px zero console/page errors`,
    page.errors.console.length + page.errors.page.length === 0,
    [...page.errors.console, ...page.errors.page].join("; "));
  check(`responsive ${width}px zero failed/bad requests`,
    page.errors.failed.length + page.errors.badStatus.length === 0,
    [...page.errors.failed, ...page.errors.badStatus].join("; "));
  if (SHOTS && (width === 320 || width === 768)) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `docs/screenshots/phase-g-${width}-hero.png` });
    for (const id of ["menu", "gallery", "reservation"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(1400);
      await page.screenshot({ path: `docs/screenshots/phase-g-${width}-${id}.png` });
    }
  }
  await page.ctx.close();
}

/* Tap targets on mobile (375) */
{
  const page = await newPage({ width: 375, height: 800 });
  await goto(page);
  await scrollThrough(page);
  const small = await page.evaluate(() => {
    const els = [...document.querySelectorAll("a, button, input, select, textarea")];
    return els
      .map((el) => {
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return {
          label: (el.getAttribute("aria-label") || el.textContent || el.id || el.tagName).trim().slice(0, 45),
          h: Math.round(r.height), w: Math.round(r.width),
          visible: style.display !== "none" && style.visibility !== "hidden" && r.width > 0 && r.height > 0,
        };
      })
      .filter((x) => x.visible && x.h < 44);
  });
  check("mobile tap targets all ≥44px tall", small.length === 0,
    small.map((s) => `${s.label} ${s.w}x${s.h}`).join("; ") || "none under 44px");
  await page.ctx.close();
}

/* ---------------- 2. Links / navigation / metadata ---------------- */
{
  const page = await newPage({ width: 1440 });
  await goto(page);
  const links = await page.evaluate(() =>
    [...document.querySelectorAll("a")].map((a) => ({
      href: a.getAttribute("href"), target: a.getAttribute("target"),
      rel: a.getAttribute("rel"), text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 40),
    })));
  check("links: none dead href=# / empty", links.every((l) => l.href && l.href !== "#"),
    `${links.length} links crawled`);
  const anchors = links.filter((l) => l.href.startsWith("#") || l.href.startsWith("/#"));
  const missingAnchors = await page.evaluate((hrefs) =>
    hrefs.filter((h) => !document.getElementById(h.replace("/#", "").replace("#", ""))),
    anchors.map((l) => l.href));
  check("links: all internal anchors resolve", missingAnchors.length === 0,
    `${anchors.length} anchors; missing: ${missingAnchors.join(",") || "none"}`);
  const tel = links.filter((l) => l.href.startsWith("tel:"));
  const mail = links.filter((l) => l.href.startsWith("mailto:"));
  check("links: tel well-formed", tel.length > 0 && tel.every((l) => /^tel:\+?\d{7,15}$/.test(l.href)), tel.map((l) => l.href).join(","));
  check("links: mailto well-formed", mail.length > 0 && mail.every((l) => /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.href)), mail.map((l) => l.href).join(","));
  const ext = links.filter((l) => l.href.startsWith("http"));
  check("links: external https + noopener on _blank",
    ext.length > 0 && ext.every((l) => l.href.startsWith("https://") && (l.target !== "_blank" || (l.rel || "").includes("noopener"))),
    ext.map((l) => l.href).join(" | "));
  const internalRoutes = [...new Set(links.filter((l) => l.href.startsWith("/") && !l.href.startsWith("/#")).map((l) => l.href))];
  for (const route of [...internalRoutes, "/icon.svg"]) {
    const res = await page.request.get(BASE + route);
    check(`route ${route} returns 200`, res.status() === 200, `status ${res.status()}`);
  }
  const meta = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? "",
    ogTitle: document.querySelector('meta[property="og:title"]')?.content ?? "",
    ogImage: document.querySelector('meta[property="og:image"]')?.content ?? "",
    icon: document.querySelector('link[rel="icon"]')?.getAttribute("href") ?? "",
    lang: document.documentElement.lang,
  }));
  check("metadata title/description/OG/favicon/lang",
    meta.title.includes("NOIR TABLE") && meta.description.length > 20 && meta.ogTitle.length > 0 &&
    meta.ogImage.includes("hero-interior") && meta.icon.length > 0 && meta.lang === "en",
    JSON.stringify(meta));

  // Sticky header + active section
  const headerBefore = await page.evaluate(() => {
    const h = document.querySelector("header");
    return { pos: getComputedStyle(h).position, bg: getComputedStyle(h).backgroundColor };
  });
  await page.locator("#menu").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const headerAfter = await page.evaluate(() => getComputedStyle(document.querySelector("header")).backgroundColor);
  check("nav sticky/fixed header gains solid bg after scroll",
    headerBefore.pos === "fixed" && headerAfter !== headerBefore.bg, `${headerBefore.bg} -> ${headerAfter}`);
  for (const id of ["about", "menu", "gallery", "contact"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const current = await page.evaluate(() =>
      document.querySelector('nav[aria-label="Primary"] a[aria-current="true"]')?.getAttribute("href"));
    check(`nav active highlight at #${id}`, current === `#${id}`, `aria-current=${current}`);
  }
  // Logo -> home
  await page.locator('header a[aria-label*="back to home"]').click();
  await page.waitForFunction(() => window.scrollY < 80, null, { timeout: 6000 }).catch(() => {});
  check("logo navigates home (top)", (await page.evaluate(() => window.scrollY)) < 80);
  await page.ctx.close();
}

/* Mobile menu behaviour */
{
  const page = await newPage({ width: 375, height: 800 });
  await goto(page);
  const burger = page.locator('button[aria-controls="mobile-menu"]');
  await burger.click();
  await page.waitForTimeout(250);
  check("mobile menu opens + aria-expanded", await page.locator("#mobile-menu").isVisible() &&
    (await burger.getAttribute("aria-expanded")) === "true");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  check("mobile menu closes on Escape", !(await page.locator("#mobile-menu").isVisible().catch(() => false)));
  await burger.click();
  await page.waitForTimeout(250);
  await page.locator('#mobile-menu a[href="#about"]').click();
  await page.waitForTimeout(900);
  check("mobile menu closes on selection + scrolls",
    !(await page.locator("#mobile-menu").isVisible().catch(() => false)) &&
    (await page.evaluate(() => window.scrollY)) > 300);
  await page.ctx.close();
}

/* ---------------- 3. Menu filtering ---------------- */
{
  const page = await newPage({ width: 1280 });
  await goto(page);
  await page.locator("#menu").scrollIntoViewIfNeeded();
  const expected = {
    Starters: "Crispy Chicken Strips", "Main Course": "Beef Steak with Pepper Sauce",
    Burgers: "Crispy Chicken Burger", Pasta: "Chicken Tikka Pasta",
    Pizza: "Chicken Tikka Pizza", Desserts: "Basque Cheesecake", Beverages: "Mint Margarita",
  };
  for (const [label, item] of Object.entries(expected)) {
    const btn = page.locator("#menu").getByRole("button", { name: label, exact: true });
    await btn.click();
    await page.waitForTimeout(300);
    const state = await page.evaluate(() => ({
      pressed: [...document.querySelectorAll('#menu button[aria-pressed="true"]')].map((b) => b.textContent.trim()),
      items: [...document.querySelectorAll("#menu ul li h4")].map((h) => h.textContent.trim()),
    }));
    check(`menu filter ${label}: 4 correct items + aria-pressed`,
      state.items.length === 4 && state.items.includes(item) &&
      state.pressed.length === 1 && state.pressed[0] === label,
      state.items.join(", "));
  }
  await page.ctx.close();
}

/* ---------------- 3b. Lightbox ---------------- */
{
  const page = await newPage({ width: 1280 });
  await goto(page);
  await page.locator("#gallery").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const trigger = page.locator("#gallery ul li button").first();
  await trigger.click();
  await page.waitForTimeout(400);
  const dialog = page.getByRole("dialog");
  check("lightbox opens, labelled 1 of 8", await dialog.isVisible() &&
    /image 1 of 8/.test((await dialog.getAttribute("aria-label")) ?? ""));
  check("lightbox focus moves to close button",
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label") === "Close gallery"));
  check("lightbox locks background scroll",
    await page.evaluate(() => document.body.style.overflow === "hidden"));
  await page.getByRole("button", { name: "Next image" }).click();
  await page.waitForTimeout(250);
  check("lightbox next button -> 2 of 8", /image 2 of 8/.test((await dialog.getAttribute("aria-label")) ?? ""));
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(250);
  check("lightbox ArrowRight -> 3 of 8", /image 3 of 8/.test((await dialog.getAttribute("aria-label")) ?? ""));
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(250);
  check("lightbox ArrowLeft -> 2 of 8", /image 2 of 8/.test((await dialog.getAttribute("aria-label")) ?? ""));
  await page.getByRole("button", { name: "Previous image" }).click();
  await page.waitForTimeout(250);
  check("lightbox prev button -> 1 of 8", /image 1 of 8/.test((await dialog.getAttribute("aria-label")) ?? ""));
  // Focus trap: tab through all controls, focus must stay in dialog
  let trapped = true;
  for (let i = 0; i < 6; i += 1) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(120);
    const inside = await page.evaluate(() =>
      document.querySelector('[role="dialog"]')?.contains(document.activeElement));
    if (!inside) trapped = false;
  }
  check("lightbox traps Tab focus inside dialog", trapped);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  check("lightbox Escape closes + scroll unlocked + focus returns to trigger",
    !(await dialog.isVisible().catch(() => false)) &&
    await page.evaluate(() => document.body.style.overflow !== "hidden") &&
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label")?.startsWith("View larger")));
  // Backdrop click
  await trigger.click();
  await page.waitForTimeout(400);
  await page.mouse.click(12, 12);
  await page.waitForTimeout(350);
  check("lightbox backdrop click closes", !(await dialog.isVisible().catch(() => false)));
  await page.ctx.close();
}

/* ---------------- 3c. Reservation form ---------------- */
{
  const page = await newPage({ width: 1280, clock: "2026-12-20T18:00:00+05:00" }); // Sunday 18:00
  await goto(page);
  await page.locator("#reservation").scrollIntoViewIfNeeded();
  const submit = () => page.getByRole("button", { name: "Request Reservation" }).click();
  const err = async (f) => page.locator(`#reservation-${f}-error`).innerText().catch(() => "");
  const fillValid = async (over = {}) => {
    const v = { name: "Ayesha Khan", phone: "0300 1234567", email: "ayesha@example.com",
      date: "2026-12-21", time: "19:00", guests: "2", ...over };
    await page.fill("#reservation-name", v.name);
    await page.fill("#reservation-phone", v.phone);
    await page.fill("#reservation-email", v.email);
    await page.selectOption("#reservation-guests", v.guests);
    await page.fill("#reservation-date", v.date);
    await page.fill("#reservation-time", v.time);
  };

  await submit(); await page.waitForTimeout(300);
  const emptyErrs = await page.evaluate(() =>
    [...document.querySelectorAll('#reservation [id$="-error"]')].map((e) => e.id));
  check("form empty submit: 5 required errors", emptyErrs.length === 5, emptyErrs.join(","));
  check("form empty submit: focus to first error (name)",
    await page.evaluate(() => document.activeElement?.id === "reservation-name"));
  check("form errors wired aria-invalid/describedby",
    await page.evaluate(() => {
      const i = document.querySelector("#reservation-email");
      return i.getAttribute("aria-invalid") === "true" &&
        i.getAttribute("aria-describedby") === "reservation-email-error";
    }));

  await fillValid({ email: "not-an-email" }); await submit(); await page.waitForTimeout(300);
  check("form bad email rejected", /valid email/.test(await err("email")), await err("email"));
  await fillValid({ phone: "12345" }); await submit(); await page.waitForTimeout(300);
  check("form bad phone rejected", /valid Pakistani number/.test(await err("phone")), await err("phone"));
  await fillValid({ date: "2026-12-19" }); await submit(); await page.waitForTimeout(300);
  check("form past date rejected", /cannot be in the past/.test(await err("date")), await err("date"));
  await fillValid({ date: "2026-12-21", time: "11:00" }); await submit(); await page.waitForTimeout(300);
  check("form time before opening rejected", /within opening hours/.test(await err("time")), await err("time"));
  await fillValid({ date: "2026-12-21", time: "23:00" }); await submit(); await page.waitForTimeout(300);
  check("form time at closing rejected", /within opening hours/.test(await err("time")), await err("time"));
  await fillValid({ date: "2026-12-20", time: "17:00" }); await submit(); await page.waitForTimeout(300);
  check("form past time today rejected", /already passed/.test(await err("time")), await err("time"));

  const guestOpts = await page.evaluate(() =>
    [...document.querySelectorAll("#reservation-guests option")].map((o) => o.value));
  check("form guests bounds 1..20 only", guestOpts.length === 20 && guestOpts[0] === "1" && guestOpts[19] === "20");
  check("form special requests capped 500 chars",
    await page.evaluate(() => document.querySelector("#reservation-specialRequests").maxLength === 500));

  await fillValid({ phone: "+92 300 1234567", guests: "20" }); await submit(); await page.waitForTimeout(400);
  let body = await page.locator("#reservation").innerText();
  check("form valid +92 phone + 20 guests -> demo-only success",
    /Demo only/.test(body) && /not sent/.test(body) && /no table has been confirmed/.test(body));
  await page.getByRole("button", { name: "Make Another Reservation" }).click();
  await page.waitForTimeout(300);
  check("form reset restores empty form",
    await page.locator("#reservation-name").isVisible() &&
    (await page.inputValue("#reservation-name")) === "");
  await fillValid({ phone: "0300-1234567", guests: "1" }); await submit(); await page.waitForTimeout(400);
  body = await page.locator("#reservation").innerText();
  check("form valid 03xx phone + 1 guest -> success", /Demo only/.test(body) && /1 guest/.test(body));
  await page.ctx.close();
}

/* ---------------- 3d. Opening hours at mocked times ---------------- */
{
  const cases = [
    ["2026-12-21T11:00:00+05:00", "Monday", /Closed now · opens today at 12:00 PM/, "Mon before opening"],
    ["2026-12-21T13:00:00+05:00", "Monday", /Open now · closes 11:00 PM/, "Mon during hours"],
    ["2026-12-25T23:30:00+05:00", "Friday", /Open now · closes 12:00 AM/, "Fri late, midnight close"],
    ["2026-12-26T00:30:00+05:00", "Saturday", /Closed now · opens today at 12:00 PM/, "Sat after midnight boundary"],
    ["2026-12-20T23:59:00+05:00", "Sunday", /Open now · closes 12:00 AM/, "Sun last minute"],
    ["2026-12-21T00:30:00+05:00", "Monday", /Closed now · opens today at 12:00 PM/, "Mon after Sun midnight close"],
  ];
  for (const [clock, day, pattern, label] of cases) {
    const page = await newPage({ width: 1024, clock });
    await goto(page);
    await page.locator("#hours").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const text = await page.locator("#hours").innerText();
    const todayRow = await page.evaluate(() =>
      document.querySelector('#hours tr[aria-current="date"] th')?.textContent ?? "");
    check(`hours ${label}: badge + today=${day}`, pattern.test(text) && todayRow.includes(day),
      `todayRow="${todayRow.trim()}"`);
    await page.ctx.close();
  }
}

/* ---------------- 3e. Hover + reduced motion ---------------- */
{
  const page = await newPage({ width: 1280 });
  await goto(page);
  const btn = page.locator("#home").getByRole("link", { name: "Explore Our Menu" });
  const bgBefore = await btn.evaluate((el) => getComputedStyle(el).backgroundColor);
  await btn.hover(); await page.waitForTimeout(500);
  const bgAfter = await btn.evaluate((el) => getComputedStyle(el).backgroundColor);
  check("hover state changes primary button colour", bgBefore !== bgAfter, `${bgBefore} -> ${bgAfter}`);
  await page.locator("#signature").scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  const cardImg = page.locator("#signature article img").first();
  const tBefore = await cardImg.evaluate((el) => getComputedStyle(el).scale);
  await page.locator("#signature article").first().hover(); await page.waitForTimeout(700);
  const tAfter = await cardImg.evaluate((el) => getComputedStyle(el).scale);
  check("hover zooms signature dish image", tBefore !== tAfter, `${tBefore} -> ${tAfter}`);
  await page.ctx.close();

  const rm = await newPage({ width: 1280, reducedMotion: "reduce" });
  await goto(rm);
  const rmState = await rm.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    heroAnim: getComputedStyle(document.querySelector(".hero-rise")).animationName,
  }));
  check("prefers-reduced-motion: smooth scroll + hero animation off",
    rmState.scroll === "auto" && rmState.heroAnim === "none", JSON.stringify(rmState));
  await rm.ctx.close();
}

/* ---------------- 5/6. Routes, images, a11y, contrast ---------------- */
for (const route of ["/", "/privacy", "/terms"]) {
  const page = await newPage({ width: 1280 });
  await goto(page, route);
  if (route === "/") await scrollThrough(page);
  check(`route ${route} zero console/page/failed/bad requests`,
    page.errors.console.length + page.errors.page.length +
    page.errors.failed.length + page.errors.badStatus.length === 0,
    [...page.errors.console, ...page.errors.page, ...page.errors.failed, ...page.errors.badStatus].join("; "));
  if (route === "/") {
    const imgs = await page.evaluate(() =>
      [...document.images].map((i) => ({ alt: i.getAttribute("alt"), ok: i.naturalWidth > 0, src: i.currentSrc.split("/").pop() })));
    check("images all loaded (naturalWidth>0)", imgs.every((i) => i.ok), `${imgs.length} img elements`);
    check("images all have alt attribute", imgs.every((i) => i.alt !== null),
      `empty-alt (decorative): ${imgs.filter((i) => i.alt === "").length}`);
    const a11y = await page.evaluate(() => {
      const headings = [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => Number(h.tagName[1]));
      let orderOk = true;
      for (let i = 1; i < headings.length; i += 1) if (headings[i] > headings[i - 1] + 1) orderOk = false;
      const controls = [...document.querySelectorAll("#reservation input, #reservation select, #reservation textarea")];
      const labelled = controls.every((c) => c.id && document.querySelector(`label[for="${c.id}"]`));
      const iconBtns = [...document.querySelectorAll("button")].filter((b) => !b.textContent.trim());
      return {
        h1: document.querySelectorAll("h1").length, orderOk, labelled,
        iconBtnsLabelled: iconBtns.every((b) => b.getAttribute("aria-label")),
        stars: [...document.querySelectorAll('[aria-label^="Rated"]')].length,
      };
    });
    check("a11y single h1 + sane heading order", a11y.h1 === 1 && a11y.orderOk, JSON.stringify(a11y));
    check("a11y form labels associated + icon buttons labelled + star aria",
      a11y.labelled && a11y.iconBtnsLabelled && a11y.stars === 3, JSON.stringify(a11y));
    // Focus-visible via real keyboard tab
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press("Tab");
    await page.waitForTimeout(200);
    const focus = await page.evaluate(() => {
      const el = document.activeElement;
      const s = getComputedStyle(el);
      return { tag: el.tagName, label: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30),
        outline: `${s.outlineWidth} ${s.outlineStyle} ${s.outlineColor}` };
    });
    check("a11y focus-visible ring on keyboard tab",
      /2px solid/.test(focus.outline), JSON.stringify(focus));
  }
  await page.ctx.close();
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};
for (const [fg, bg, label, min] of [
  ["#ffffff", "#111111", "white on noir", 4.5],
  ["#b8b8b8", "#111111", "muted on noir", 4.5],
  ["#b8b8b8", "#1b1b1b", "muted on surface", 4.5],
  ["#c9a96e", "#111111", "gold on noir", 4.5],
  ["#c9a96e", "#1b1b1b", "gold on surface", 4.5],
  ["#111111", "#c9a96e", "noir text on gold button", 4.5],
  ["#111111", "#a9884e", "noir text on gold-dark hover", 4.5],
  ["#fca5a5", "#1b1b1b", "error red-300 on surface", 4.5],
]) {
  const r = Number(ratio(fg, bg));
  check(`contrast ${label} ≥ ${min}:1`, r >= min, `${r}:1`);
}

/* ---------------- Final screenshots ---------------- */
if (SHOTS) {
  mkdirSync("docs/screenshots", { recursive: true });
  for (const [width, name] of [[1440, "phase-g-desktop"], [375, "phase-g-mobile"]]) {
    const page = await newPage({ width, height: width === 375 ? 800 : 900 });
    await goto(page);
    await scrollThrough(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: true });
    check(`screenshot ${name}.png captured`, true, `${width}px full page`);
    await page.ctx.close();
  }
  const page = await newPage({ width: 320, height: 700 });
  await goto(page);
  await page.waitForTimeout(600);
  await page.screenshot({ path: "docs/screenshots/phase-g-320.png" });
  check("screenshot phase-g-320.png captured", true, "320px hero");
  await page.ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
writeFileSync("/tmp/qa-results.json", JSON.stringify(results, null, 2));
console.log(`\nQA TOTAL: ${results.length - failed.length}/${results.length} passed, ${failed.length} failed`);
if (failed.length) console.log("FAILURES:\n" + failed.map((f) => `- ${f.name}: ${f.detail}`).join("\n"));
process.exit(failed.length ? 1 : 0);
