"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { GridarMark } from "@/components/GridarMark";
import type { BlogPost } from "@/lib/blog-api";
import { filterArticles, topicLabel } from "@/lib/blog-search";

function formatDate(iso: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("fr-CA", {
      year: "numeric",
      month: "short",
      timeZone: "UTC",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function gradientFor(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const angles = ["135deg", "120deg", "150deg", "180deg", "200deg", "165deg"];
  const angle = angles[h % angles.length];
  const hue = 145 + (h % 30);
  return `linear-gradient(${angle}, hsl(${hue}, 60%, 30%) 0%, hsl(${hue + 10}, 70%, 18%) 50%, #0a0a0a 100%)`;
}

type Card = Pick<BlogPost, "title" | "slug" | "tags" | "published_at" | "excerpt">;
const linkStyle = "group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[0.97] motion-safe:transition-transform";
const fieldStyle = "min-w-0 w-full rounded-xl border border-white/15 bg-zinc-900 py-3 text-base text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-300";

export function BlogList({ posts }: { posts: Card[] }) {
  const [activeTag, setActiveTag] = useState("");
  const [query, setQuery] = useState("");
  const allTags = useMemo(() => {
    const tags = posts.flatMap((post) => (post.tags ?? []).map(topicLabel)).filter(Boolean);
    return [...new Set(tags)].sort((a, b) => a.localeCompare(b, "fr-CA"));
  }, [posts]);
  const filtered = useMemo(() => filterArticles(posts, query, activeTag), [posts, query, activeTag]);
  const [featured, ...rest] = filtered;

  return (
    <>
      <div className="mb-6 flex items-baseline gap-3 flex-wrap">
        <h2 id="articles" tabIndex={-1} className="scroll-mt-20 font-bold tracking-tight text-2xl md:text-3xl">
          Les articles
        </h2>
        <span role="status" aria-atomic="true" className="font-mono text-sm text-emerald-300">
          {filtered.length} {filtered.length === 1 ? "résultat" : "résultats"}
        </span>
      </div>
      <div role="search" aria-label="Articles du blog" className="hidden [@media(scripting:enabled)]:flex gap-3 flex-col sm:flex-row mb-7">
        <label className="relative flex-1 min-w-0">
          <span className="sr-only">Rechercher dans les articles</span>
          <Search aria-hidden="true" className="size-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input type="search" placeholder="Ex. audit, SEO local" value={query} maxLength={120}
            onChange={(event) => setQuery(event.target.value)} className={`${fieldStyle} pl-12 pr-4 placeholder:text-zinc-400`} />
        </label>
        {allTags.length > 0 && (
          <label className="sm:w-52">
            <span className="sr-only">Filtrer par thème</span>
            <select value={activeTag} onChange={(event) => setActiveTag(event.target.value)}
              className={`${fieldStyle} px-3 h-full cursor-pointer active:scale-[0.97] motion-safe:transition-transform`}>
              <option value="">Tous les thèmes</option>
              {allTags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
            </select>
          </label>
        )}
        {(query || activeTag) && (
          <button type="button" onClick={() => { setQuery(""); setActiveTag(""); }}
            className="inline-flex min-h-11 items-center gap-1 justify-center rounded-lg px-2 text-sm text-emerald-300 hover:text-emerald-200 focus-visible:ring-2 focus-visible:ring-emerald-300 motion-safe:transition active:scale-[0.97]">
            <X aria-hidden="true" className="size-4" />Effacer
          </button>
        )}
      </div>
      {!featured && (
        <p className="text-zinc-300 text-center py-12">
          {posts.length ? "Aucun article trouvé. Essaie un autre terme ou choisis tous les thèmes." : "Aucun article publié pour le moment."}
        </p>
      )}

      {featured && (
        <Link href={`/blog/${featured.slug}`} className={`${linkStyle} mb-10`}>
          <article className="relative grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/10 hover:border-emerald-400/40 transition-colors bg-zinc-900/40">
            <div
              className="aspect-[5/2] md:aspect-auto md:min-h-[320px] relative"
              style={{ background: gradientFor(featured.slug) }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                <GridarMark size={128} className="size-20 md:size-32" />
              </div>
              <span className="absolute top-4 left-4 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10 text-emerald-300 font-mono">
                {query || activeTag ? "Premier résultat" : "À la une"}
              </span>
            </div>
            <div className="p-5 md:p-10 flex flex-col justify-center">
              <div className="flex items-center flex-wrap gap-3 text-xs text-zinc-400 mb-3">
                {featured.published_at && <span>{formatDate(featured.published_at)}</span>}
                {featured.tags?.[0] && (
                  <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">
                    {featured.tags[0]}
                  </span>
                )}
              </div>
              <h3 className="text-xl md:text-3xl font-bold tracking-tight leading-tight mb-3 group-hover:text-emerald-300 motion-safe:transition-colors">
                {featured.title}
              </h3>
              {featured.excerpt && (
                <p className="text-zinc-400 leading-relaxed mb-5 line-clamp-3">
                  {featured.excerpt}
                </p>
              )}
              <div className="inline-flex items-center gap-1 text-sm text-emerald-300 group-hover:gap-2 transition-all">
                Lire l&apos;article
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </article>
        </Link>
      )}

      {rest.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className={linkStyle}>
              <article className="h-full rounded-xl overflow-hidden border border-white/10 hover:border-emerald-400/40 transition-colors bg-zinc-900/40 flex flex-col">
                <div className="aspect-[16/9] relative" style={{ background: gradientFor(post.slug) }}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                    <GridarMark size={64} className="h-16 w-16" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-zinc-400 mb-2">
                    {post.published_at && <span>{formatDate(post.published_at)}</span>}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight leading-snug mb-2 group-hover:text-emerald-300 transition-colors">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                  )}
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
