/**
 * Public blog API client. Reads HostedPost rows from the Gridar backend
 * (Site #6 in hosted mode = the gridar.app marketing blog).
 *
 * Used by Server Components - fetch() inherits Next.js' caching:
 *   { next: { revalidate: 3600 } } -> ISR, refresh every hour
 *   { cache: 'no-store' }            -> dynamic, every request
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.gridar.app";
const BLOG_SITE_ID = Number(process.env.NEXT_PUBLIC_BLOG_SITE_ID || 6);
const REVALIDATE_SECONDS = 3600;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  language: string;
  tags: string[];
  cover_image: string;
  reading_time: number;
  featured: boolean;
  status: string;
  view_count: number;
  published_at: string;
  updated_at?: string;
  category?: string | null;
  category_slug?: string | null;
};

type ListResponse = {
  count: number;
  next: number | null;
  previous: string | null;
  results: BlogPost[];
};

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  // The API returns a page number. An incomplete response must not
  // replace the last complete sitemap during ISR.
  const posts = new Map<string, BlogPost>();
  let page = 1;
  while (true) {
    const url = new URL('/api/public/sites/' + BLOG_SITE_ID + '/posts/', API_URL);
    url.search = new URLSearchParams({ page_size: '100', language: 'fr', page: String(page) }).toString();
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error('Blog page ' + page + ': HTTP ' + res.status);
    const data: ListResponse | BlogPost[] = await res.json();
    const rows = Array.isArray(data) ? data : data.results;
    for (const post of rows) posts.set(post.slug, post);
    if (Array.isArray(data) || data.next === null) {
      if (!Array.isArray(data) && posts.size !== data.count) {
        throw new Error('Incomplete public blog index');
      }
      return [...posts.values()];
    }
    if (data.next !== page + 1 || !rows.length || page >= data.count) {
      throw new Error('Invalid public blog pagination');
    }
    page = data.next;
  }
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  const url = `${API_URL}/api/public/sites/${BLOG_SITE_ID}/posts/${encodeURIComponent(slug)}/`;
  const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error('Blog post: HTTP ' + res.status);
  }
  return res.json();
}

// The publishing API supplies "API" when a post has no signature.
// A system account says nothing about who wrote the article.
export function creditedAuthor(label?: string | null) {
  const name = label?.trim();
  if (!name || name === "API" || name === "Admin") return undefined;
  const team = name === "Équipe Gridar" || name === "L'équipe Gridar";
  return { "@type": team ? "Organization" : "Person", name };
}

export function readingTime(content: string): number {
  if (!content) return 1;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
