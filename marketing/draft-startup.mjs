// Run with node --test draft-startup.mjs after next build. No external requests by default.
import { chromium } from "playwright";
import { resolve, sep } from "node:path";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import test from "node:test";

const live = process.env.CHECK_GRIDAR_PUBLIC === "yes";
const site = live ? "https://www.gridar.app" : "https://gridar.test";

test("the SEO draft keeps early input through hydration, preview and the downloaded file", async () => {
  const browser = await chromium.launch();
  try {
    for (const [route, width] of [["/seo", 360], ["/en/seo", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 840 } });
      let release;
      const scripts = new Promise(done => { release = done; });
      const errors = [];
      page.on("pageerror", e => errors.push(e.name));
      await page.route("**/*", async handler => {
        const req = handler.request();
        const { origin, pathname } = new URL(req.url());
        if (req.method() !== "GET" || site !== origin) {
          errors.push(req.method());
          return handler.abort();
        }
        if (req.resourceType() === "script") await scripts;
        if (live) return handler.continue();
        if (pathname === route) return handler.fulfill({ path: ".next/server/app" + route + ".html" });
        if (pathname.startsWith("/_next/static/")) {
          const file = resolve(".next", pathname.slice(7));
          assert.ok(file.startsWith(resolve(".next/static") + sep));
          return handler.fulfill({ path: file });
        }
        return handler.fulfill({ status: 404, body: "" });
      });
      try {
        await page.goto(site + route + "#atelier", { waitUntil: "commit" });
        const inputs = page.locator("#atelier fieldset input, #atelier fieldset textarea");
        const file = page.locator("#atelier [download]");
        const values = ["vélos à Québec", 'Vélos & pièces <Québec>', 'Découvrez nos "vélos" & nos prix.\nOuvert de 9 h à 17 h.'];
        for (const [i, value] of values.entries()) await inputs.nth(i).fill(value);
        assert.equal(await file.count(), 0);
        release();
        await file.waitFor();
        assert.deepEqual(await page.locator("[id^=preview-]").allTextContents(), values);
        await inputs.nth(1).press("End");
        await inputs.nth(1).press("!");
        values[1] += "!";
        assert.deepEqual(await inputs.evaluateAll(els => els.map(el => el.value)), values);
        assert.deepEqual(await page.locator("[id^=preview-]").allTextContents(), values);
        const [download] = await Promise.all([page.waitForEvent("download"), file.click()]);
        assert.equal(download.suggestedFilename(), route === "/seo" ? "brouillon-seo.txt" : "seo-draft.txt");
        const text = await readFile(await download.path(), "utf8");
        for (const value of values) assert.ok(text.includes(value));
        const summary = page.locator("#atelier summary");
        await summary.focus();
        await summary.press("Enter");
        const code = page.locator("#atelier pre code");
        await code.waitFor();
        const snippet = await code.textContent();
        assert.ok(text.includes(snippet));
        const tags = await page.evaluate(markup => {
          const doc = new DOMParser().parseFromString(markup, "text/html");
          return [...doc.head.children].map(el => [el.localName, el.name || "", el.content || el.textContent]);
        }, snippet);
        assert.deepEqual(tags, [["title", "", values[1]], ["meta", "description", values[2]]]);
        for (const [i, value] of values.entries()) {
          await inputs.nth(i).fill("  ");
          assert.equal(await file.count(), 0);
          await page.locator("#atelier [role=status]").waitFor();
          await inputs.nth(i).fill(value);
          await file.waitFor();
        }
        assert.deepEqual(errors, []);
      } finally {
        release();
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});
