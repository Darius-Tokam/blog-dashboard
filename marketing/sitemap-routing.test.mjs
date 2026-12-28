// Run after next build. Exercise the installed Next proxy with real HTTP headers.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { request } from "node:http";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const xml = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const checked = ["/seo-checker", "/canadian-seo", "/seo-bilingue-canada"];

function head(port, path, host) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port, path, method: "HEAD", headers: { host } }, res => {
      res.resume();
      resolve({ code: res.statusCode, location: res.headers.location });
    });
    req.setTimeout(8000, () => req.destroy(new Error("Local HEAD timed out")));
    req.on("error", reject);
    req.end();
  });
}

test("every sitemap page resolves to www in one step and keeps its query", {timeout: 60000}, async t => {
  assert.ok(urls.length > 0);
  const pages = new Set(urls.map(url => url.pathname));
  assert.equal(pages.size, urls.length);
  for (const path of checked) assert.ok(pages.has(path), path);
  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", "0"],
    { stdio: ["ignore", "pipe", "inherit"], windowsHide: true });
  t.after(() => server.kill());
  const port = await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.once("exit", code => reject(new Error("Next stopped before startup: " + code)));
    let log = "";
    server.stdout.on("data", chunk => {
      log += chunk.toString();
      const match = log.match(/http:\/\/127\.0\.0\.1:(\d+)/);
      if (match && /ready in/i.test(log)) resolve(Number(match[1]));
    });
  });
  const query = "?ref=canada&lang=en";
  const failures = [];
  for (const url of urls) {
    assert.equal(url.origin, "https://www.gridar.app");
    assert.equal(url.search + url.hash, "");
    const result = await head(port, url.pathname + query, "gridar.app");
    if (result.code !== 308 || result.location !== url.href + query) failures.push([url.pathname, result]);
  }
  assert.deepEqual(failures, []);
  for (const path of checked) {
    for (const host of ["gridar.app", "www.gridar.app"]) {
      const response = await head(port, path + "/" + query, host);
      assert.equal(response.code, 308);
      assert.ok(response.location);
      // A slash-only redirect can be relative on the canonical host.
      const resolved = new URL(response.location, "https://" + host + path + "/" + query);
      assert.equal(resolved.href, "https://www.gridar.app" + path + query, host + path);
    }
    assert.equal((await head(port, path, "www.gridar.app")).code, 200);
    assert.equal((await head(port, path, "localhost")).location, undefined);
  }
  for (const path of ["/login", "/dashboard", "/seo-checker/other"]) {
    const response = await head(port, path, "gridar.app");
    assert.ok(!response.location?.startsWith("https://www.gridar.app/"), path);
  }
  t.diagnostic(pages.size + " sitemap entries checked");
});
