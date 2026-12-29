"use client";

import Link from "next/link";
import { GridarMark } from "@/components/GridarMark";
import { NAV_TOOLS } from "@/lib/tools-nav";
import { useAuth } from "@/context/AuthContext";

const canadaLink =
  "inline-flex min-h-11 items-center rounded-sm text-zinc-300 underline decoration-zinc-700 underline-offset-4 hover:text-emerald-300 hover:decoration-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-[0.97] motion-safe:transition";

/**
 * Shared marketing footer, mirrors the landing footer:
 * - border-white/5 top border, zinc-500 text on zinc-950.
 * - Brand block + nav links + legal row at the bottom.
 */
export function MarketingFooter() {
  const { isAuthenticated } = useAuth();
  const authedHref = isAuthenticated ? "/sites" : "/login";
  const headerCtaLabel = isAuthenticated ? "Tableau de bord" : "Connexion";

  return (
    <footer className="relative z-10 border-t border-white/5 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6 py-12 text-sm text-zinc-500">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-3 text-zinc-100">
              <GridarMark className="h-[30px] w-[30px] text-emerald-400" />
              <span className="font-semibold text-[1.4rem]">Gridar</span>
            </div>
            <p>
              Le SaaS SEO bilingue FR-CA, conçu et opéré au Québec. Pour les PME
              québécoises qui veulent ranker. Aucun investisseur, aucun pivot prévu.
            </p>
            <nav aria-label="SEO au Canada" className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-300">
                SEO au Canada
              </p>
              <div className="grid grid-cols-[auto_1fr_1fr] items-center justify-items-start gap-x-4 gap-y-1">
                <span aria-hidden="true" className="font-mono text-xs text-emerald-400">FR</span>
                <Link href="/seo" hrefLang="fr-CA" prefetch={false} className={canadaLink}>Débuter en SEO</Link>
                <Link href="/tools/services-seo-canada" hrefLang="fr-CA" prefetch={false} className={canadaLink}>Comparer des devis</Link>
                <span aria-hidden="true" className="font-mono text-xs text-emerald-400">EN</span>
                <Link href="/en/seo" lang="en-CA" hrefLang="en-CA" prefetch={false} className={canadaLink}>SEO basics</Link>
                <Link href="/tools/seo-services-canada" lang="en-CA" hrefLang="en-CA" prefetch={false} className={canadaLink}>Compare SEO quotes</Link>
              </div>
            </nav>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-zinc-300 text-xs font-medium uppercase tracking-wider mb-1">
                Outils gratuits
              </span>
              {NAV_TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="hover:text-zinc-100"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-zinc-300 text-xs font-medium uppercase tracking-wider mb-1">
                Ressources
              </span>
              <Link href="/tools" className="hover:text-zinc-100">Tous les outils</Link>
              <Link href="/docs" className="hover:text-zinc-100">Documentation</Link>
              <Link href="/blog" className="hover:text-zinc-100">Blog</Link>
              <Link href="/api-docs" className="hover:text-zinc-100">API REST</Link>
              <Link href="/docs/integrations" className="hover:text-zinc-100">Intégrations</Link>
              <Link href="/mcp" className="hover:text-zinc-100">Connecteur IA</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-zinc-300 text-xs font-medium uppercase tracking-wider mb-1">
                Gridar
              </span>
              <Link href="/#pricing" className="hover:text-zinc-100">Tarifs</Link>
              <Link href={authedHref} className="hover:text-zinc-100">{headerCtaLabel}</Link>
              <a href="mailto:tokamdarius@gmail.com" className="hover:text-zinc-100">Contact</a>
              <a
                href="https://github.com/TokDar2410621/blog-dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 text-xs flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-start md:items-center">
          <span>© {new Date().getFullYear()} Gridar - Arivex Studio</span>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-zinc-100">Confidentialité</Link>
            <Link href="/terms" className="hover:text-zinc-100">Conditions</Link>
            <span>Fait à Saint-Hyacinthe, QC.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
