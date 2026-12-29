/**
 * Server-side helpers for the Docs section. Walks the repo-root docs/
 * folder at build time, returns all slugs + each markdown file's content.
 * Mirrors the slug rules of the Vite implementation:
 *   docs/README.md             -> ''        (index)
 *   docs/foo.md                -> 'foo'
 *   docs/foo/README.md         -> 'foo'
 *   docs/foo/bar.md            -> 'foo/bar'
 */
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

// docs/ lives INSIDE marketing/ so the folder ships with any deployment
// of this app (remote CLI uploads, git builds, local). The "../docs"
// fallback covers stale checkouts where the folder hasn't moved yet.
const _localDocs = path.resolve(process.cwd(), "docs");
const DOCS_DIR = existsSync(_localDocs)
  ? _localDocs
  : path.resolve(process.cwd(), "..", "docs");

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      out.push(...(await walk(full)));
    } else if (e.isFile() && e.name.endsWith(".md")) {
      out.push(full);
    }
  }
  return out;
}

function fileToSlug(filePath: string): string {
  const rel = path.relative(DOCS_DIR, filePath).replace(/\\/g, "/");
  const trimmed = rel.replace(/\.md$/, "").replace(/\/README$/, "");
  return trimmed === "README" ? "" : trimmed;
}

export async function listDocRoutes() {
  const files = await walk(DOCS_DIR);
  return files.map(file => ({
    source: path.relative(DOCS_DIR, file).replace(/\\/g, "/"),
    slug: fileToSlug(file),
  }));
}

export async function listDocSlugs(): Promise<string[]> {
  return (await listDocRoutes()).map(({ slug }) => slug);
}

export async function readDoc(slug: string) {
  const files = await walk(DOCS_DIR);
  for (const f of files) {
    if (fileToSlug(f) === slug) {
      return {
        source: path.relative(DOCS_DIR, f).replace(/\\/g, "/"),
        content: await readFile(f, "utf-8"),
      };
    }
  }
  return null;
}

export const DOCS_NAV: { label: string; slug: string; section?: boolean }[] = [
  { label: "Démarrer", slug: "", section: true },
  { label: "Vue d'ensemble", slug: "" },
  { label: "Démarrage rapide", slug: "getting-started" },
  { label: "Paramètres du site", slug: "site-settings" },

  { label: "Connecter ton site", slug: "connect", section: true },
  { label: "Comparaison des modes", slug: "connect" },
  { label: "WordPress", slug: "connect/wordpress" },
  { label: "Shopify", slug: "connect/shopify" },
  { label: "Webflow", slug: "connect/webflow" },
  { label: "Hébergé (sous-domaine)", slug: "connect/hosted" },
  { label: "Externe (API-pull)", slug: "connect/external" },

  { label: "Workflows", slug: "generate-article", section: true },
  { label: "Générer un article", slug: "generate-article" },
  { label: "Éditeur d’articles", slug: "editor" },
  { label: "Articles multilingues", slug: "translation" },
  { label: "Gestion des images", slug: "images" },

  { label: "Outils SEO", slug: "seo-tools", section: true },
  { label: "Outils SEO complets", slug: "seo-tools" },
  { label: "Outils de recherche", slug: "research" },
  { label: "Google Search Console", slug: "gsc" },

  { label: "Compte et facturation", slug: "plans-credits", section: true },
  { label: "Plans, crédits et quotas", slug: "plans-credits" },
  { label: "Multi-sites", slug: "multi-domain" },
  { label: "API REST publique", slug: "api" },
  { label: "Integrations (MCP, n8n)", slug: "integrations" },

  { label: "Recettes pratiques", slug: "use-cases", section: true },
  { label: "11 cas d’usage", slug: "use-cases" },

  { label: "Aide", slug: "faq", section: true },
  { label: "FAQ", slug: "faq" },
  { label: "Dépannage", slug: "troubleshooting" },
  { label: "Changelog", slug: "changelog" },
];

// Section headers and navigation links can point to the same document.
// The root /docs already has a static sitemap entry.
export const publicDocSlugs = [...new Set(DOCS_NAV.map(({ slug }) => slug).filter(Boolean))];

export function rewriteDocLink(href: string, source: string): string {
  if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/|[?#])/i.test(href)) {
    return href;
  }
  // A folder index and a sibling article have different slugs but the same base directory.
  const [file] = href.split(/[?#]/, 1);
  const target = path.posix.resolve("/", path.posix.dirname(source), file.replace(/^\/docs(?=\/|$)/, "/"));
  const slug = target.replace(/\.md$/, "").replace(/\/README$/, "").replace(/\/$/, "");
  return `/docs${slug}${href.slice(file.length)}`;
}
