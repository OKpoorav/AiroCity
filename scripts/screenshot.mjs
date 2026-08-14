import { chromium } from "playwright";

const out = process.argv[2] || "/tmp/shot";
const browser = await chromium.launch();
const logs = [];

for (const [name, w, h] of [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning")
      logs.push(`[${name}] ${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => logs.push(`[${name}] pageerror: ${e.message}`));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}-${name}-hero.png` });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}-${name}-full.png`, fullPage: true });
  await page.close();
}

await browser.close();
console.log(logs.length ? logs.join("\n") : "no console issues");
