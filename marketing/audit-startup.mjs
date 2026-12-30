// Run after next build. The browser never submits a domain or loads an external service.
import { chromium } from "playwright";
import { resolve, sep } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";

test("audit retains a domain pasted before scripts start", async () => {
  const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || undefined });
  try {
    for (const [width, query, pasted, expected] of [
      [360, "", "atelier.ca", "atelier.ca"],
      [1440, "?domain=exemple.ca", "", "exemple.ca"],
      [390, "?domain=exemple.ca", "atelier.ca", "atelier.ca"],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 840 } });
      const assets = resolve(".next/static");
      let release;
      const scripts = new Promise(done => { release = done; });
      const writes = [];
      await page.route("**/*", async route => {
        const req = route.request();
        const { pathname } = new URL(req.url());
        if (req.method() !== "GET") {
          if (!pathname.endsWith("/token/refresh/")) writes.push(pathname);
          return route.abort();
        }
        if (pathname === "/audit") return route.fulfill({ path: ".next/server/app/audit.html" });
        if (pathname.startsWith("/_next/static/")) {
          if (req.resourceType() === "script") await scripts;
          const file = resolve(".next", pathname.slice(7));
          assert.ok(file.startsWith(assets + sep));
          return route.fulfill({ path: file });
        }
        return route.fulfill({ status: 404, body: "" });
      });
      await page.goto("https://gridar.test/audit" + query, { waitUntil: "commit" });
      const input = page.locator("#domaine-audite");
      await input.waitFor();
      if (pasted) await input.fill(pasted);
      const ready = page.waitForRequest(r => r.url().endsWith("/api/public/audit-stats/"));
      release();
      await ready;
      await page.waitForLoadState("load");
      await page.waitForFunction(() => !document.querySelector("button[form=verifier-accueil]").disabled,
        undefined, { timeout: 4000 });
      assert.equal(await input.inputValue(), expected);
      assert.ok(await page.locator("form button[type=submit]").first().isEnabled());
      assert.deepEqual(writes, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
