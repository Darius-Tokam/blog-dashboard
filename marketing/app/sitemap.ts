import type { MetadataRoute } from "next";
import { fetchBlogPosts } from "@/lib/blog-api";
import { publicDocSlugs } from "@/lib/docs";
import { listLandings } from "@/lib/landing-api";
import { editorialDate } from "@/lib/editorial-dates";

const SITE = "https://www.gridar.app";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, landings] = await Promise.all([
    fetchBlogPosts(),
    listLandings(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE}/blog`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/docs`, changeFrequency: "weekly", priority: 0.9 },
    ...publicDocSlugs.map((slug) => ({
      url: `${SITE}/docs/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE}/api-docs`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/audit`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/seo-checker`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/tools/google-rank-checker-canada`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/tools/seo-competitor-analysis`, lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/tools/seo-roi-canada`, lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/mcp`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/gridar-pour-chatgpt`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/gridar-pour-claude`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/gridar-pour-agent`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/tools`, changeFrequency: "weekly", priority: 0.9 },
    ...["seo", "en/seo", "en/tools"].map(slug => ({
      url: SITE + "/" + slug, lastModified: "2026-12-28",
    })),
    ...["seo-bilingue-canada", "canadian-seo"].map((slug) => ({
      url: `${SITE}/${slug}`,
      lastModified: "2026-12-28",
    })),
    ...["keyword-rank-tracker", "comparateur-positions-google", "local-seo", "services-seo-canada", "seo-services-canada"].map((slug) => ({
      url: `${SITE}/tools/${slug}`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE}/tools/ai-visibility-checker`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/tools/competitor-gap`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/tools/ai-citation-checker`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/tools/competitor-compare`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/tools/keyword-difficulty`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE}/tools/seo-roi-calculator`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    // /tools/seo-audit stays out on purpose: it redirects to /audit, already
    // declared above. A sitemap must not advertise a redirect.
    {
      url: `${SITE}/suivi-position-google-canada`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    // Landings SEO ecrites a la main, une par groupe de requetes mesure dans
    // Search Console et verifie absent du top 10 le 2026-08-30.
    ...[
      "logiciel-referencement-automatique",
      "referencement-pme-quebec",
      "audit-technique-site-web",
      "redaction-seo-quebec",
      "rapport-seo-automatique",
    ].map((slug) => ({
      url: `${SITE}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: editorialDate(`/blog/${p.slug}`, p.published_at, p.updated_at)
      ?? (p.published_at ? new Date(p.published_at) : undefined),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // HostedLanding rows served at the site root via app/[slug]/page.tsx.
  // Higher priority than blog posts because these are conversion-optimized
  // money pages, not informational articles.
  const landingRoutes: MetadataRoute.Sitemap = landings.map((l) => ({
    url: `${SITE}/${l.slug}`,
    lastModified: editorialDate(`/${l.slug}`, l.updated_at)
      ?? (l.updated_at ? new Date(l.updated_at) : undefined),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  for (const route of staticRoutes) {
    const modified = editorialDate(new URL(route.url).pathname);
    if (modified) route.lastModified = modified;
  }
  return [...staticRoutes, ...postRoutes, ...landingRoutes];
}
