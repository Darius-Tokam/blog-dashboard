// node --experimental-strip-types --test seo-regression.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchBlogPosts } from './lib/blog-api.ts';
import { marketingHref } from './lib/marketing-href.ts';

test('pagination keeps older posts in the sitemap and on the blog', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    const page = Number(url.searchParams.get('page'));
    calls.push(page);
    assert.equal(url.searchParams.get('language'), 'fr');
    const results = Array.from({ length: page === 1 ? 100 : 31 },
      (_, i) => ({ slug: 'post-' + ((page - 1) * 100 + i) }));
    return Response.json({ count: 131, next: page === 1 ? 2 : null, results });
  });
  const posts = await fetchBlogPosts();
  assert.deepEqual(calls, [1, 2]);
  assert.equal(posts.length, 131);
  assert.equal(posts.at(-1).slug, 'post-130');
});

test('a failed page cannot replace a complete index', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  await assert.rejects(fetchBlogPosts(), /HTTP 503/);
});

test('invalid pagination and missing posts fail without looping', async (t) => {
  for (const next of [1, null]) {
    const mock = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ count: 2, next, results: [{ slug: 'a' }] }));
    await assert.rejects(fetchBlogPosts(), /pagination|Incomplete/);
    mock.mock.restore();
  }
});

test('hosted CTAs use existing local routes and preserve external links', () => {
  assert.equal(marketingHref('/contact'), '/#contact');
  assert.equal(marketingHref('https://gridar.app/audit?domain=example.org'), '/audit?domain=example.org');
  assert.equal(marketingHref('https://www.gridar.app/login'), '/login');
  assert.equal(marketingHref('https://gridar.app.example.org/a'), 'https://gridar.app.example.org/a');
  assert.equal(marketingHref('https://gridar.app//example.org'), 'https://gridar.app//example.org');
});

test('the sitemap lists each public guide once and only links to existing documents', async () => {
  const { DOCS_NAV, listDocSlugs, publicDocSlugs } = await import('./lib/docs.ts');
  const files = new Set(await listDocSlugs());
  assert.ok(publicDocSlugs.includes('gsc'));
  assert.ok(publicDocSlugs.includes('multi-domain'));
  assert.ok(publicDocSlugs.includes('use-cases'));
  assert.ok(!publicDocSlugs.includes(''));
  assert.equal(publicDocSlugs.length, new Set(publicDocSlugs).size);
  for (const slug of publicDocSlugs) assert.ok(files.has(slug), slug);
  for (const { slug } of DOCS_NAV) if (slug) assert.ok(publicDocSlugs.includes(slug), slug);
});

test('editorial notes keep unknown pages intact and never repeat an existing link', async () => {
  const { readingNotes, withReadingNote } = await import('./lib/reading-notes.ts');
  assert.equal(withReadingNote('/blog/other', 'Original'), 'Original');
  for (const [path, note] of Object.entries(readingNotes)) {
    const dest = note.match(/\]\((\/[^)]+)\)\.$/)[1];
    assert.notEqual(path, dest);
    assert.ok(!dest.startsWith('//'));
    const combined = withReadingNote(path, 'Original');
    assert.equal(combined, 'Original\n\n' + note);
    assert.equal(withReadingNote(path, combined), combined);
    assert.equal(withReadingNote(path, '[Lien](' + dest + ')').split(dest).length, 2);
  }
});
