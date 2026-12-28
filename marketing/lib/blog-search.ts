// Literal search of the public index, including French text without accents.
export function searchTerms(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("fr-CA")
    .replace(/œ/g, "oe").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

export function topicLabel(value: string) {
  const tag = value.trim().toLocaleLowerCase("fr-CA");
  return ["seo", "ia", "api", "mcp", "eeat"].includes(tag) ? tag.toUpperCase() : tag;
}

type Summary = { title: string; excerpt: string; tags: string[] };

// The CMS orders by publication day only. Keep same-day cards in a stable order.
type DatedCard = { slug: string; published_at: string };
export function newestFirst(a: DatedCard, b: DatedCard) {
  return (b.published_at || "").localeCompare(a.published_at || "") || a.slug.localeCompare(b.slug, "fr-CA");
}

export function filterArticles<T extends Summary>(posts: T[], query: string, topic: string) {
  const words = searchTerms(query);
  return posts.filter((post) => {
    const tags = post.tags ?? [];
    if (topic && !tags.some((tag) => topicLabel(tag) === topic)) return false;
    if (!words.length) return true;
    const text = searchTerms([post.title, post.excerpt, ...tags].join(" ")).join(" ");
    return words.every((word) => text.includes(word));
  });
}
