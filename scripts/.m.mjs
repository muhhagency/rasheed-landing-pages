import { chromium } from "playwright";
const out = process.argv[2];
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:4173/app.html", { waitUntil: "domcontentloaded" });
const t0 = Date.now();
for (const ms of [150, 500, 900, 1400, 2200]) {
  const wait = ms - (Date.now() - t0); if (wait > 0) await p.waitForTimeout(wait);
  await p.screenshot({ path: `${out}/t${ms}.png` });
}
for (const y of [250, 500]) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/s${y}.png` }); }
const rm = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await rm.goto("http://localhost:4173/app.html", { waitUntil: "networkidle" });
console.log("reduced:", await rm.evaluate(() => [".sh-hero__ph2", ".sh-hero__title", ".sh-hero__earned"].map(s => getComputedStyle(document.querySelector(s)).animationName)));
console.log("motion:", await p.evaluate(() => [".sh-hero__ph2", ".sh-hero__title", ".sh-way"].map(s => getComputedStyle(document.querySelector(s)).animationName + " | " + getComputedStyle(document.querySelector(s)).animationTimeline)));
await b.close();
