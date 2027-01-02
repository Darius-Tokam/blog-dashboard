// Run after next build. Exercise the installed Next proxy with real HTTP headers.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { request } from "node:http";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);

test("the Canadian tool budget explains year one and links to both quote comparisons in the HTML", () => {
  const html = readFileSync(".next/server/app/calculateur-prix-outils-seo-canada.html", "utf8").split("</body>")[0];
  assert.match(html, /id="calc-transition"/);
  assert.match(html, /49,88\s*\$/);
  for (const slug of ["services-seo-canada","seo-services-canada"]) {
    assert.equal(html.split('href="/tools/' + slug + '"').length, 2);
    const dest = readFileSync(".next/server/app/tools/" + slug + ".html", "utf8");
    assert.match(dest, /id="quotes"/);
    assert.match(dest, /id="quote-example"/);
  }
});

test("both Canadian SEO workshops include the example but no stale download before hydration", () => {
  for (const route of ["seo", "en/seo"]) {
    const html = readFileSync(".next/server/app/" + route + ".html", "utf8");
    const workshop = html.match(/<section\b[^>]*id="atelier"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(workshop, route);
    assert.match(workshop, /<details\b[^>]*>[\s\S]*?<code>&lt;title&gt;[\s\S]+?&lt;meta name=&quot;description&quot;/);
    assert.match(workshop, /<noscript>/);
    assert.doesNotMatch(workshop, /<a\b[^>]*\bdownload=/);
  }
});

test("technical audit keeps the URL checks separate from the homepage scanner without JavaScript", () => {
  const html = readFileSync(".next/server/app/audit-technique-site-web.html", "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.equal(main.match(/<h1\b/g)?.length, 1);
  const diagnostic = main.match(/<section id="diagnostic"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(diagnostic);
  assert.equal(diagnostic.match(/<details\b/g)?.length, 6);
  assert.equal(diagnostic.match(/<summary\b/g)?.length, 6);
  assert.match(diagnostic, /https:\/\/search\.google\.com\/search-console/);
  assert.match(diagnostic, /noindex/);
  assert.match(diagnostic, /canonique/);
  assert.doesNotMatch(diagnostic, /<form\b/);
  assert.match(main, /href="\/audit"[^>]*>Tester mon accueil/);
  assert.match(main, /href="\/seo#atelier"/);
  assert.match(main, /href="\/tools\/services-seo-canada#request"/);
  assert.doesNotMatch(main, /Chaque lien interne est suivi/);
});

test("the shared public footer exposes both Canadian guides and quote tools in the initial HTML", () => {
  const targets = [
    ["/seo", "fr-CA"],
    ["/tools/services-seo-canada", "fr-CA"],
    ["/en/seo", "en-CA"],
    ["/tools/seo-services-canada", "en-CA"],
  ];
  for (const route of ["docs/faq", "api-docs", "logiciel-referencement-automatique", "suivi-position-google-canada"]) {
    const html = readFileSync(".next/server/app/" + route + ".html", "utf8");
    const nav = html.match(/<footer\b[^>]*>[\s\S]*?<nav aria-label="SEO au Canada"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav, "Missing Canada links on " + route);
    const links = [...nav[1].matchAll(/<a\s([^>]+)>([^<]+)<\/a>/g)];
    assert.equal(links.length, targets.length);
    for (const [dest, lang] of targets) {
      const matches = links.filter(([, attrs]) => attrs.includes('href="' + dest + '"'));
      assert.equal(matches.length, 1, route + " to " + dest);
      assert.ok(matches[0][1].toLowerCase().includes('hreflang="' + lang.toLowerCase() + '"'));
      assert.ok(matches[0][2].trim().length > 0);
      assert.doesNotMatch(matches[0][1], /nofollow|aria-hidden/);
    }
  }
});

test("the six standalone Canadian pages do not preload the session client", () => {
  const chunks = new Map();
  function sessionScripts(route) {
    const html = readFileSync(".next/server/app/" + route + ".html", "utf8");
    const src = [...html.matchAll(/<script\b[^>]*\bsrc="\/_next\/(static\/chunks\/[\w.~-]+\.js)(?:\?[^"]*)?"/g)];
    assert.ok(src.length > 0, "No scripts found for " + route);
    return src.map(([, file]) => {
      if (!chunks.has(file)) chunks.set(file, readFileSync(".next/" + file, "utf8"));
      return chunks.get(file);
    }).some(body => body.includes("/auth/me/") || body.includes("/auth/token/refresh/"));
  }
  assert.equal(sessionScripts("index"), true, "The home page still uses the visitor’s session");
  for (const route of ["seo", "en/seo", "tools/services-seo-canada", "tools/seo-services-canada",
    "seo-bilingue-canada", "canadian-seo"]) {
    assert.equal(sessionScripts(route), false, route);
  }
});

test("Québec SME and writing guides keep their URLs and their own revision dates", () => {
  for (const slug of [
    "seo-pme-quebecoise-le-plan-realiste-sans-agence",
    "outil-de-redaction-seo-pour-tpe-ce-dont-tu-as-besoin-quand-tu-es-trois",
  ]) {
    const url = "https://www.gridar.app/blog/" + slug;
    const nodes = xml.split("</url>").filter(node => node.includes("<loc>" + url + "</loc>"));
    assert.equal(nodes.length, 1, slug);
    const day = nodes[0].match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1];
    assert.ok(day && day >= "2026-12-29", slug);
    const page = readFileSync(".next/server/app/blog/" + slug + ".html", "utf8");
    assert.ok(page.includes('rel="canonical" href="' + url + '"'), slug);
    assert.equal(page.match(/<h1\b/g)?.length, 1);
  }
});

test("French cost, revenue and tool pages lead to the time estimate without JavaScript", () => {
  const read = path => readFileSync(".next/server/app/" + path + ".html", "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const route = "logiciel-referencement-automatique";
  const calculator = read(route);
  assert.equal(calculator.split('id="calcul"').length, 2);
  for (const [path, context] of [
    ["tools", "Choisir un logiciel"],
    ["tools/seo-roi-calculator", "Et si tes ventes restent stables ?"],
    ["calculateur-prix-outils-seo-canada", "80 minutes par mois"],
  ]) {
    const body = read(path);
    const link = 'href="/' + route + '#calcul"';
    assert.equal(body.split(link).length, 2, path);
    assert.ok(body.includes(context) && body.indexOf(context) < body.indexOf(link), path);
    assert.ok(body.includes('rel="canonical" href="https://www.gridar.app/' + path + '"'));
  }
});
const xml = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const checked = ["/seo-checker", "/canadian-seo", "/seo-bilingue-canada", "/en/tools", "/tools/local-seo", "/tools/services-seo-canada", "/tools/seo-services-canada", "/tools/seo-competitor-analysis", "/tools/seo-roi-canada"];

test("French comparison explains the losing query and points to the Search Console guide before hydration", () => {
  const guide = "/blog/suivi-de-position-google-au-canada-la-methode-fiable-pour-savoir-ou-tu-rankes-vraiment";
  const compare = "/tools/comparateur-positions-google";
  const en = "/tools/keyword-rank-tracker";
  const body = path => readFileSync(".next/server/app" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const french = body(compare);
  assert.equal(french.split('href="' + guide + '"').length, 2);
  assert.match(french, /réparation de vélo/);
  assert.match(french, /310 à 328/);
  assert.match(french, /18 à 11/);
  assert.ok(!body(en).includes(guide));
  for (const path of [guide, compare]) {
    const location = "<loc>https://www.gridar.app" + path + "</loc>";
    assert.equal(xml.split(location).length, 2);
    const date = xml.split(location)[1].split("</url>")[0].match(/<lastmod>(\d{4}-\d{2}-\d{2})/);
    assert.ok(date && date[1] >= "2026-12-29", path);
  }
});

test("Québec SMEs can choose a next step from the blog without JavaScript", () => {
  const pme = "referencement-pme-quebec";
  const html = page => readFileSync(".next/server/app/" + page + ".html", "utf8");
  const initial = page => html(page).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const body = initial(pme);
  const target = "https://www.gridar.app/" + pme;
  assert.equal(urls.filter(u => u.href === target).length, 1);
  assert.ok(body.includes('rel="canonical" href="' + target + '"'));
  assert.equal((body.match(/<h1\b/g) || []).length, 1);
  assert.ok(initial("blog").includes('href="/' + pme + '"'));
  assert.ok(body.includes('href="#priorites"'));
  assert.ok(body.includes('id="priorites"'));
  const choices = [...body.matchAll(/<details\b[^>]*name="priorite-pme"[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(choices.length, 4);
  for (const [, choice] of choices) {
    assert.match(choice, /<summary\b/);
    assert.match(choice, /href="\//);
  }
  for (const path of ["seo", "tools/services-seo-canada", "seo-bilingue-canada", "audit",
    "logiciel-seo-pme-quebec", "logiciel-seo-local-quebec", "suivi-position-google-canada"]) {
    assert.ok(body.includes('href="/' + path + '"'), path);
  }
  const schemas = [...html(pme).matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(m => JSON.parse(m[1]));
  const faq = schemas.find(s => s["@type"] === "FAQPage");
  assert.equal(faq?.mainEntity.length, 6);
  for (const q of faq.mainEntity) {
    assert.ok(body.includes(q.name));
    assert.ok(body.includes(q.acceptedAnswer.text));
  }
  assert.doesNotMatch(body, /trois mois pour|six à douze mois|et pas en anglais/i);
});

test("Canadian SEO prices pair each three-month subtotal with the source and remaining term", () => {
  for (const [slug, fr] of [["services-seo-canada", true], ["seo-services-canada", false]]) {
    const html = readFileSync(".next/server/app/tools/" + slug + ".html", "utf8")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const prices = html.match(/<section id="rates"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(prices && html.includes('href="#rates"'), slug);
    assert.match(prices, /datetime="2026-12-30"/i);
    assert.match(prices, fr ? /trois mois/ : /three months/);
    const cards = [...prices.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(m => m[1]);
    assert.equal(cards.length, 3);
    for (const [url, amounts] of [
      ["https://www.bizgo.co/referencement-seo/", [497, 1491, 2982, 1491]],
      ["https://localrank.agency/pricing/", [349, 1047]],
      ["https://northseo.ca/services/gbp-management", [500, 1500]],
    ]) {
      const card = cards.find(text => text.includes('href="' + url + '"'));
      assert.ok(card, url);
      const numbers = [...card.matchAll(/<data value="(\d+)"/g)].map(m => Number(m[1]));
      assert.deepEqual(numbers, amounts);
      assert.ok(card.includes(fr ? "par mois" : "per month"));
    }
    const entry = xml.split("</url>").find(row => row.includes("<loc>https://www.gridar.app/tools/" + slug + "</loc>"));
    const day = entry?.match(/<lastmod>(\d{4}-\d{2}-\d{2})/)?.[1];
    assert.ok(day && day >= "2026-12-30", slug);
  }
});

test("SEO Canada has a usable quote request before hydration in both languages", () => {
  for (const [slug, request, directory, price] of [
    ["services-seo-canada", "Préparer ma demande de devis", "Voir les prestataires", "dollars canadiens"],
    ["seo-services-canada", "Prepare my quote request", "See provider examples", "CAD"],
  ]) {
    const html = readFileSync(".next/server/app/tools/" + slug + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const section = html.match(/<section id="request"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    assert.equal(html.split('href="#request"').length, 2);
    assert.ok(html.includes(request));
    assert.equal(html.split('id="request"').length, 2);
    assert.equal(section.match(/type="checkbox"/g)?.length, 3);
    assert.ok(section.includes('id="request-text"') && section.includes(price));
    assert.ok(section.includes('href="#scope"') && section.includes(directory));
    assert.ok(section.includes('<noscript>'));
    assert.doesNotMatch(section, /<form\b|mailto:/);
  }
});

test("SEO services pages are bilingual, distinct from beginner guides and useful without JavaScript", () => {
  const page = path => readFileSync(".next/server/app/" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const routes = { "fr-CA": "tools/services-seo-canada", "en-CA": "tools/seo-services-canada" };
  for (const [lang,path] of Object.entries(routes)) {
    const html=page(path);
    const url="https://www.gridar.app/"+path;
    assert.equal(urls.filter(u=>u.href===url).length,1);
    assert.ok(html.includes('rel="canonical" href="'+url+'"'));
    assert.ok(html.includes('<main lang="'+lang+'"'));
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const example = html.match(/<section id="quote-example"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    const rows = [...example.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)];
    const budget = rows.at(-1)?.[1] ?? "";
    assert.match(budget, lang === "fr-CA" ? /Budget à prévoir/ : /Total budget/);
    assert.deepEqual([...budget.matchAll(/<td\b[^>]*>(.*?)<\/td>/g)].map(m => m[1].replace(/\D/g,"")), ["7800", "12600"]);
    assert.match(example, lang === "fr-CA" ? /4\s800\s\$ de moins/ : /\$4,800 less/);
    assert.match(example, /id="extras"/);
    assert.match(example, lang === "fr-CA" ? /800\s\$ de plus par mois/ : /extra \$800 a month/);
    const roi = page("tools/seo-roi-calculator");
    assert.equal(roi.split('href="/' + path + '#extras"').length, 2);
    assert.match(roi, /405 \$/);
    if (lang === "fr-CA") {
      const article = page("blog/audit-seo-gratuit-quebec-ce-que-ca-revele");
      assert.equal(article.split('href="/' + path + '#extras"').length, 2);
      assert.match(article, /liste de vérifications après un audit/);
    }
    assert.match(html, /<noscript>/);
    assert.match(html,/do-i-need-seo/);
    for (const [locale,target] of Object.entries(routes))
      assert.ok(html.toLowerCase().includes('hreflang="'+locale.toLowerCase()+'" href="https://www.gridar.app/'+target+'"'));
    for (const source of lang==="fr-CA"?["seo","seo-bilingue-canada"]:["en/seo","canadian-seo"]) {
      assert.ok(page(source).includes('href="/'+path+'"'),source);
    }
  }
});

test("local SEO in Canada is discoverable and readable without scripts", () => {
  const page = path => readFileSync(".next/server/app/" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const url = "https://www.gridar.app/tools/local-seo";
  assert.equal(urls.filter(u => u.href === url).length, 1);
  const html = page("tools/local-seo");
  assert.ok(html.includes('rel="canonical" href="' + url + '"'));
  assert.match(html, /<main lang="en-CA"/);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.match(html, /Fictional example/);
  assert.match(html, /Call button clicks on the profile/);
  assert.match(html, /href="\/tools\/google-rank-checker-canada"/);
  for (const source of ["en/tools", "tools/keyword-rank-tracker"]) {
    assert.ok(page(source).includes('href="/tools/local-seo"'), source);
  }
});

test("the Canadian report has one public URL and a usable static example", () => {
  const url="https://www.gridar.app/rapport-seo-automatique";
  const html=readFileSync(".next/server/app/rapport-seo-automatique.html","utf8").split("<script>self.__next_f.push")[0];
  assert.equal(urls.filter(item=>item.href===url).length,1);
  assert.ok(html.includes('rel="canonical" href="'+url+'"'));
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  assert.match(html,/Exemple fictif/);
  assert.match(html,/Atelier de vélos à Lévis/);
  assert.match(html,/<table/);
  assert.match(html,/href="\/tools\/comparateur-positions-google"/);
  assert.match(readFileSync(".next/server/app/blog.html","utf8"),/href="\/rapport-seo-automatique"/);
});

test("the blog and audit examples lead to the matching English and French exercises in server HTML", () => {
  const html = path => readFileSync(".next/server/app" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const blog = html("/blog");
  const guides = blog.match(/<nav aria-label="Guides SEO pour débuter"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  assert.equal(guides.match(/<a\b/g)?.length, 2);
  for (const [locale, path] of [["fr-CA", "/seo"], ["en-CA", "/en/seo"]]) {
    const tags = [...guides.matchAll(/<a\b[^>]*>/g)].map(m => m[0]).filter(tag => tag.includes('href="' + path + '"'));
    assert.equal(tags.length, 1, path);
    assert.ok(tags[0].includes('lang="' + locale + '"'));
    assert.ok(tags[0].toLowerCase().includes('hreflang="' + locale.toLowerCase() + '"'));
    assert.ok(!/nofollow/i.test(tags[0]));
    assert.ok(html(path).includes('<main lang="' + locale + '"'));
  }
  const pricing = blog.match(/<details id="devis-atelier"[^>]*>([\s\S]*?)<\/details>/)?.[1] ?? "";
  const audit = html("/audit").match(/<section id="exemple-rapport"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.equal(blog.match(/<details\b/g)?.length, 4);
  assert.equal(blog.match(/<details\b[^>]*\bopen\b/g)?.length, 1);
  assert.match(pricing, /5\s?400\s?\$/);
  assert.match(pricing, /12\s?600\s?\$/);
  assert.match(audit, /titre HTML/);
  assert.match(audit, /href="#domaine-audite"/);
  for (const [lang, workshop, comparison] of [
    ["fr-CA", "/seo", "/tools/services-seo-canada"],
    ["en-CA", "/en/seo", "/tools/seo-services-canada"],
  ]) {
    for (const [block, path, id] of [[pricing, comparison, "quote-example"], [audit, workshop, "atelier"]]) {
      const tags = [...block.matchAll(/<a\b[^>]*>/g)].map(m => m[0]).filter(tag => tag.includes('href="' + path + '#' + id + '"'));
      assert.equal(tags.length, 1, path);
      assert.ok(tags[0].toLowerCase().includes('hreflang="' + lang.toLowerCase() + '"'));
      assert.ok(html(path).includes('id="' + id + '"'));
    }
  }
});

test("Canadian resources link directly to both quote tools and title workshops before hydration", () => {
  const html = path => readFileSync(".next/server/app" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const nav = html("/index").match(/<nav aria-label="Guides et outils SEO au Canada"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  const guide = html("/blog/audit-seo-gratuit-quebec-ce-que-ca-revele");
  const lesson = guide.match(/<section id="tester-accueil"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  const link = (block, href, lang) => {
    const tags = [...block.matchAll(/<a\b[^>]*>/g)].map(m => m[0]);
    const matches = tags.filter(tag => tag.includes('href="' + href + '"'));
    assert.equal(matches.length, 1, href);
    assert.ok(matches[0].toLowerCase().includes('hreflang="' + lang.toLowerCase() + '"'), href);
  };
  for (const [lang, seo, quote, tracker] of [
    ["fr-CA", "/seo", "/tools/services-seo-canada", "/tools/comparateur-positions-google"],
    ["en-CA", "/en/seo", "/tools/seo-services-canada", "/tools/keyword-rank-tracker"],
  ]) {
    link(nav, seo, lang);
    link(nav, quote, lang);
    link(nav, tracker, lang);
    link(lesson, seo + "#atelier", lang);
    assert.match(html(seo), /<section\b[^>]*id="atelier"/);
    for (const path of [seo, quote, tracker]) {
      assert.ok(html(path).includes('rel="canonical" href="https://www.gridar.app' + path + '"'));
    }
  }
});

test("the audit offers a separate HTML check and explains its cache before any request", () => {
  const page = readFileSync(".next/server/app/audit.html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(page, /<button[^>]*form="verifier-accueil"[^>]*>Vérifier mes corrections/);
  assert.match(page, /<form id="verifier-accueil"/);
  assert.match(page, /attends cinq minutes/);
  assert.doesNotMatch(page, /Publie la page et relance l’audit/);
  assert.equal(page.match(/id="domaine-audite"/g)?.length, 1);
});

test("the audit lesson enhances only the original guide and preserves a non-script path", () => {
  const route = "/blog/audit-seo-gratuit-quebec-ce-que-ca-revele";
  const html = path => readFileSync(".next/server/app" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const page = html(route);
  assert.ok(page.includes('rel="canonical" href="https://www.gridar.app' + route + '"'));
  assert.equal(page.match(/<h1\b/g)?.length, 1);
  const lesson = page.match(/<section id="tester-accueil"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.match(lesson, /<form\b[\s\S]*?<input\b[^>]*id="domaine-accueil"/);
  assert.match(lesson, /<noscript>[\s\S]*?atelier[\s\S]*?<\/noscript>/);
  assert.match(lesson, /href="\/audit"/);
  assert.match(lesson, /href="\/audit#exemple-rapport"/);
  assert.doesNotMatch(lesson, /autorun/);
  assert.doesNotMatch(html("/blog/faire-un-audit-seo-gratuit-de-ton-site-au-quebec-par-ou-commencer"), /id="tester-accueil"/);
});

test("Canadian SEO ROI has a worked example without scripts and separate English entry points", () => {
  const page = path => readFileSync(".next/server/app/" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const path = "/tools/seo-roi-canada";
  const roi = page(path);
  assert.equal(roi.match(/<h1\b/g)?.length, 1);
  assert.match(roi, /<main lang="en-CA"/);
  assert.ok(roi.includes('rel="canonical" href="https://www.gridar.app' + path + '"'));
  assert.ok(roi.includes('href="/tools/seo-services-canada"'));
  assert.ok(roi.includes('href="/en/seo"') && roi.includes('href="/en/tools"'));
  assert.ok(roi.includes("hero-reveal") && roi.includes("tool-hero-word"));
  assert.match(roi, /<noscript>[^<]*<p[^>]*>Use the example/);
  const example = roi.match(/<section id="example"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.ok(example.includes("26 extra sales") && example.includes("15.4%") && example.includes("$1,200 ahead"));
  for (const source of ["/en/tools", "/en/seo"]) assert.ok(page(source).includes('href="' + path + '"'));
  assert.doesNotMatch(page("/en/seo"), /Compare six free/);
  assert.doesNotMatch(page("/seo"), /seo-roi-canada/);
  assert.ok(page("/tools/seo-roi-calculator").includes('rel="canonical" href="https://www.gridar.app/tools/seo-roi-calculator"'));
});

test("the English tools and their entry points are available in the initial HTML", () => {
  const page = path => readFileSync(".next/server/app/" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const hub = page("en/tools");
  assert.match(hub, /<link rel="canonical" href="https:\/\/www\.gridar\.app\/en\/tools"/);
  assert.match(hub, /<main lang="en-CA"/);
  assert.equal(hub.match(/<h1\b/g)?.length, 1);
  assert.equal(hub.match(/<article\b/g)?.length, 10);
  assert.equal(hub.match(/type="radio"/g)?.length, 10);
  assert.match(hub, /<title>10 Free SEO Tools for Canada \| Gridar<\/title>/);
  const competitor = "tools/seo-competitor-analysis";
  const analysis = page(competitor);
  assert.equal(analysis.match(/<h1\b/g)?.length, 1);
  assert.match(analysis, /<main lang="en-CA"/);
  assert.ok(analysis.includes('rel="canonical" href="https://www.gridar.app/'+competitor+'"'));
  assert.ok(analysis.includes("seobility.net/en/seocheck/") && analysis.includes("seo website checker"));
  assert.ok(analysis.includes("hero-reveal") && analysis.includes("tool-hero-word"));
  for (const html of [hub,page("tools/google-rank-checker-canada")]) {
    assert.ok(html.includes('href="/'+competitor+'"'));
  }
  for (const id of ["rank", "index", "clicks", "homepage", "demand", "speed", "local", "quotes", "roi", "competitors"]) {
    assert.ok(hub.includes('aria-describedby="' + id + '-answer"'), id);
    assert.ok(hub.includes('href="#' + id + '"') && hub.includes('id="' + id + '"'), id);
  }
  for (const path of ["seo-checker", "tools/google-rank-checker-canada", "tools/keyword-rank-tracker", "canadian-seo", "tools"]) {
    assert.ok(hub.includes('href="/' + path + '"'), path);
  }
  for (const source of ["en/seo", "seo-checker", "tools"]) {
    assert.ok(page(source).includes('href="/en/tools"'), source);
  }
});

test("Canadian tools list the service calculators separately from local results and software fees", () => {
  const read = path => readFileSync(".next/server/app/" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const fr = read("tools");
  const en = read("en/tools");
  for (const [hub, target] of [[fr, "tools/services-seo-canada"], [fr, "calculateur-prix-outils-seo-canada"],
                               [en, "tools/seo-services-canada"], [en, "tools/local-seo"]]) {
    assert.ok(hub.includes('href="/' + target + '"'), target);
    assert.ok(read(target).includes('rel="canonical" href="https://www.gridar.app/' + target + '"'), target);
  }
  for (const [id, path] of [["quotes", "tools/seo-services-canada"], ["local", "tools/local-seo"]]) {
    const href = 'href="/' + path + '"';
    assert.ok(en.split('<section id="compare"')[0].includes(href));
    assert.ok(en.split('<article id="' + id + '"')[1]?.split("</article>")[0].includes(href));
  }
  assert.ok(!fr.includes('href="/tools/seo-services-canada"'));
  assert.ok(!en.includes('href="/tools/services-seo-canada"'));
});

test("article links follow the same order as the public blog index in both directions", () => {
  const read = path => readFileSync(".next/server/app" + path + ".html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const cards = [...read("/blog").matchAll(/<a\b[^>]*\bhref="(\/blog\/[^"]+)"[^>]*>\s*<article\b/g)].map(m => m[1]);
  const published = urls.map(u => u.pathname).filter(path => path.startsWith("/blog/"));
  assert.ok(cards.length > 1);
  assert.deepEqual([...cards].sort(), [...published].sort());
  for (const [index, path] of cards.entries()) {
    const nav = [...read(path).matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/gi)]
      .flatMap(m => [...m[1].matchAll(/<a\b[^>]*\bhref="(\/blog\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]);
    const expected = [];
    if (index > 0) expected.push(["Précédent", cards[index-1]]);
    if (index + 1 < cards.length) expected.push(["Suivant", cards[index+1]]);
    assert.deepEqual(nav.map(m => [m[2].replace(/<[^>]+>/g," ").trim().split(/\s+/)[0],m[1]]), expected, path);
  }
});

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

test("each guide includes a native, collapsed mobile directory with a current page", () => {
  const docs = urls.filter(url => url.pathname === "/docs" || url.pathname.startsWith("/docs/"));
  assert.ok(docs.length > 1);
  for (const { pathname } of docs) {
    const html = readFileSync(".next/server/app" + pathname + ".html", "utf8");
    const directory = html.match(/<details\b([^>]*)>([\s\S]*?)<\/details>/);
    assert.ok(directory, pathname);
    assert.doesNotMatch(directory[1], /\bopen\b/);
    assert.match(directory[2], /<summary\b[^>]*>[\s\S]*?Sommaire des guides/);
    const active = directory[2].match(/<a\b[^>]*aria-current="page"[^>]*>/g);
    assert.equal(active?.length, 1);
    assert.ok(active[0].includes('href="' + pathname + '"'), pathname);
  }
});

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
  const sources = readdirSync("docs", { recursive: true }).filter(file => file.endsWith(".md"));
  assert.ok(sources.length > 0);
  for (const file of sources) {
    const source = "/docs/" + file.replaceAll("\\", "/");
    const target = source.replace(/\.md$/, "").replace(/\/README$/, "");
    assert.ok(pages.has(target), target);
    assert.ok(!pages.has(source), source);
    assert.equal((await head(port, target, "www.gridar.app")).code, 200, target);
    for (const host of ["gridar.app", "www.gridar.app"]) {
      for (const suffix of ["", "/"]) {
        const res = await head(port, source + suffix + query, host);
        assert.equal(res.code, 308, host + source + suffix);
        assert.equal(res.location, "https://www.gridar.app" + target + query, source);
      }
    }
  }
  for (const missing of ["/docs/no-such-guide", "/docs/connect/no-such-guide.md"]) {
    const res = await head(port, missing, "www.gridar.app");
    assert.equal(res.code, 404, missing);
    assert.equal(res.location, undefined);
  }
  t.diagnostic(sources.length + " documentation sources checked");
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
  for (const path of ["/login", "/dashboard", "/seo-checker/other", "/en/tools/other"]) {
    const response = await head(port, path, "gridar.app");
    assert.ok(!response.location?.startsWith("https://www.gridar.app/"), path);
  }
  t.diagnostic(pages.size + " sitemap entries checked");
});

test("SEO automation separates homepage checks, review and monthly costs in the initial HTML", () => {
  const path = "logiciel-referencement-automatique";
  const html = readFileSync(".next/server/app/" + path + ".html", "utf8");
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const url = "https://www.gridar.app/" + path;
  assert.equal(urls.filter(u => u.href === url).length, 1);
  assert.ok(body.includes('rel="canonical" href="' + url + '"'));
  assert.equal((body.match(/<h1\b/g) || []).length, 1);
  assert.ok(body.includes('href="#calcul"') && body.includes('id="calcul"'));
  assert.ok(body.includes('id="comparaison"'));
  assert.ok(body.includes('name="twitter:title" content="Logiciel de référencement automatique | Gridar"'));
  assert.match(body, /<section(?=[^>]*id="calcul")(?=[^>]*tabindex="-1")/i);
  for (const route of ["audit", "suivi-position-google-canada", "tools/competitor-gap",
    "seo-automatique-quebec", "tools", "login", "mcp", "tools/comparateur-positions-google"]) {
    assert.ok(body.includes('href="/' + route + '"'), route);
  }
  assert.match(body, /page d’accueil/);
  assert.match(body, /courriel pour le rapport complet/);
  assert.match(body, /relecture comprise/);
  assert.doesNotMatch(body, /explore le site|liens morts|aucun chiffre inventé/i);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(m => JSON.parse(m[1]));
  assert.equal(schemas.find(s => s["@type"] === "SoftwareApplication")?.url, url);
  const faq = schemas.find(s => s["@type"] === "FAQPage");
  assert.equal(faq?.mainEntity.length, 6);
  for (const q of faq.mainEntity) {
    assert.ok(body.includes(q.name));
    assert.ok(body.includes(q.acceptedAnswer.text));
  }
});

test("each connector renders its own read-only SEO example and source without JavaScript", () => {
  const titles = new Set();
  for (const [path, tool, evidence] of [
    ["mcp", "gridar_list_sites", "domaine"],
    ["gridar-pour-claude", "gridar_list_keywords", "date du relevé"],
    ["gridar-pour-agent", "gridar_gsc_queries", "position moyenne"],
    ["gridar-pour-chatgpt", "gridar_site_seo_score", "non mesuré"],
  ]) {
    const html = readFileSync(".next/server/app/" + path + ".html", "utf8");
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main);
    assert.equal(main.match(/<h1\b/g)?.length, 1);
    titles.add(html.match(/<title>([^<]+)<\/title>/)?.[1]);
    assert.ok(html.includes('rel="canonical" href="https://www.gridar.app/' + path + '"'));
    assert.ok(main.includes(tool), path);
    assert.ok(main.toLowerCase().includes(evidence), path);
    assert.match(main, /Exemple fictif/);
    assert.doesNotMatch(main, /61\/100|4,2 s|<a\b[^>]*>\s*<button\b|btb_/);
    assert.match(main, /href="#configuration"/);
    assert.match(main, /id="configuration"/);
    assert.match(main, /href="https:\/\/(?:support\.claude\.com|code\.claude\.com|help\.openai\.com|cursor\.com)\//);
  }
  assert.equal(titles.size, 4);
});
