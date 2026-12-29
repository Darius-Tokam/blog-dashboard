// Site edits outside the CMS. These are publication days, not build times.
// Keep dates per URL so editing one guide does not refresh the entire sitemap.
const revisions = new Map<string, string>([
  ["/blog/combien-de-temps-avant-que-ton-seo-donne-des-resultats", "2026-12-29"],
  ["/blog/hreflang-pour-site-bilingue-au-canada-servir-la-bonne-langue-a-google", "2026-12-29"],
  ["/blog/migrer-ton-site-web-sans-perdre-ton-referencement-le-guide-etape-par-etape", "2026-12-29"],
  ["/blog/optimiser-tes-balises-title-et-meta-description-sans-te-compliquer-la-vie", "2026-12-29"],
  ["/blog/sous-domaine-ou-sous-dossier-seo", "2026-12-29"],
  ["/blog/structure-url-seo-permaliens", "2026-12-29"],
  ["/", "2026-12-29"],
  ["/audit", "2026-12-29"],
  ["/tools/services-seo-canada", "2026-12-29"],
  ["/tools/seo-services-canada", "2026-12-29"],
  ["/en/tools", "2026-12-29"],
  ["/en/seo", "2026-12-29"],
  ["/tools/google-rank-checker-canada", "2026-12-29"],
  ["/audit-seo-gratuit-quebec", "2026-12-28"],
  ["/audit-seo-quebec-instantane", "2026-12-28"],
  ["/audit-technique-site-web", "2026-12-29"],
  ["/blog", "2026-12-29"],
  ["/blog/audit-seo-automatique-ce-quun-scan-detecte-et-ce-quil-te-laisse-sur-les-bras", "2026-12-28"],
  ["/blog/audit-seo-gratuit-quebec-ce-que-ca-revele", "2026-12-29"],
  ["/blog/audit-seo-gratuit-au-quebec-par-ou-commencer-sans-payer-un-sou", "2026-12-28"],
  ["/blog/balise-title-seo-le-titre-qui-decide-si-on-clique-sur-ton-resultat", "2026-12-28"],
  ["/blog/cannibalisation-de-mots-cles-quand-tes-propres-pages-se-nuisent", "2026-12-28"],
  ["/blog/comment-ranker-google-quebec-2026", "2026-12-28"],
  ["/blog/comment-ranker-sur-google-au-quebec-le-plan-qui-tient-la-route", "2026-12-28"],
  ["/blog/declin-de-contenu-seo-reperer-une-page-qui-decroche-avant-de-la-perdre", "2026-12-28"],
  ["/blog/ecrire-du-contenu-seo-en-francais-quebecois-ce-qui-change-vraiment", "2026-12-28"],
  ["/blog/erreurs-seo-frequentes-pme-quebecoises-comment-les-corriger", "2026-12-28"],
  ["/blog/faire-un-audit-seo-gratuit-de-ton-site-au-quebec-par-ou-commencer", "2026-12-28"],
  ["/blog/generation-darticles-seo-par-ia-ce-qui-marche-vraiment", "2026-12-28"],
  ["/blog/google-search-console-le-guide-du-debutant-pour-enfin-comprendre-tes-donnees", "2026-12-28"],
  ["/blog/le-brief-de-contenu-seo-automatise-ce-quil-fait-a-ta-place-et-ce-quil-ne-fait-pas", "2026-12-28"],
  ["/blog/outil-de-redaction-seo-pour-tpe-ce-dont-tu-as-besoin-quand-tu-es-trois", "2026-12-29"],
  ["/blog/outil-seo-francais-canada", "2026-12-29"],
  ["/blog/prix-abonnement-seo-pme-quebec-a-quoi-tattendre-vraiment", "2026-12-29"],
  ["/blog/prix-dun-outil-seo-au-canada-combien-ca-coute-vraiment-et-pour-quoi", "2026-12-29"],
  ["/blog/prix-outil-seo-canada-2026", "2026-12-29"],
  ["/blog/seo-bilingue-au-quebec-le-hreflang-qui-evite-que-google-melange-tes-versions", "2026-12-28"],
  ["/blog/generateur-articles-ia-en-francais-ce-quil-faut-verifier-avant-de-publier", "2026-12-28"],
  ["/blog/meilleur-outil-seo-au-quebec-comment-choisir-selon-ta-situation", "2026-12-28"],
  ["/blog/seo-local-au-quebec-optimiser-ta-fiche-google-business-sans-payer-dagence", "2026-12-28"],
  ["/blog/seo-local-pme-quebec-fiche-google-business", "2026-12-28"],
  ["/blog/seo-pme-quebecoise-le-plan-realiste-sans-agence", "2026-12-29"],
  ["/blog/suivi-de-position-google-au-canada-ce-que-tu-mesures-vraiment", "2026-12-28"],
  ["/blog/suivi-de-position-google-au-canada-la-methode-fiable-pour-savoir-ou-tu-rankes-vraiment", "2026-12-29"],
  ["/blog/suivi-de-position-google-au-canada-la-methode-pour-savoir-ou-tu-ranks-vraiment", "2026-12-28"],
  ["/calculateur-prix-outils-seo-canada", "2026-12-29"],
  ["/gridar-vs-ahrefs-quel-outil-seo-pour-le-quebec", "2026-12-28"],
  ["/logiciel-referencement-automatique", "2026-12-29"],
  ["/logiciel-seo-local-quebec", "2026-12-28"],
  ["/logiciel-seo-pme-quebec", "2026-12-28"],
  ["/logiciel-seo-quebec", "2026-12-28"],
  ["/referencement-pme-quebec", "2026-12-29"],
  ["/seo-automatique-quebec", "2026-12-28"],
  ["/suivi-position-google-canada", "2026-12-28"],
  ["/tools", "2026-12-29"],
  ["/tools/comparateur-positions-google", "2026-12-29"],
  ["/tools/seo-roi-calculator", "2026-12-29"],
  ["/tools/ai-citation-checker", "2026-12-28"],
  ["/tools/ai-visibility-checker", "2026-12-28"],
  ["/tools/keyword-difficulty", "2026-12-28"],
  ["/tools/competitor-gap", "2026-12-28"],
  ["/tools/competitor-compare", "2026-12-28"],
]);

// These corrections live in the CMS. Old cached copies must keep the original
// publication date until the corresponding update reaches the article feed.
const cmsGuides = new Set([
  "/blog/balise-canonique-rel-canonical-eviter-contenu-duplique",
  "/blog/robotstxt-le-fichier-qui-dit-a-google-ou-aller-et-ou-ne-pas-aller",
  "/blog/sitemap-xml-le-soumettre-a-google-sans-te-compliquer-la-vie",
]);

// Preserve the caller's normal sitemap date for unreviewed pages and newer landings.
// For a reviewed article the original publication and the last edit are separate.
export function editorialDate(path: string, original?: string | null, updated?: string | null) {
  const day = revisions.get(path);
  if (day && original && original.slice(0, 10) > day) return undefined;
  if (updated && /^\d{4}-\d{2}-\d{2}T/.test(updated) && Number.isFinite(Date.parse(updated))) {
    const edited = updated.slice(0, 10);
    if (day && edited > day) return edited;
    if (!day && cmsGuides.has(path) && edited >= "2026-12-29" && original && edited > original.slice(0, 10)) return edited;
  }
  return day;
}
