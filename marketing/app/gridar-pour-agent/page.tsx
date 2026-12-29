import type { Metadata } from "next";
import { ConnectorPage } from "@/components/ConnectorPage";

export const metadata: Metadata = {
  title: "Serveur MCP SEO pour Cursor et Claude Code",
  description: "Configure Gridar avec Claude Code ou Cursor. Vérifie le site, le slug et les requêtes Search Console d’un article avant de modifier son code.",
  alternates: { canonical: "/gridar-pour-agent" },
  openGraph: {
    title: "Serveur MCP SEO pour Cursor et Claude Code",
    description: "Configure Gridar avec Claude Code ou Cursor. Vérifie le site, le slug et les requêtes Search Console d’un article avant de modifier son code.",
    url: "https://www.gridar.app/gridar-pour-agent",
    type: "website",
  },
};

export default function GridarPourAgentPage() {
  return (
    <ConnectorPage
      eyebrow="Gridar pour développeurs"
      title="Quelles recherches mènent à cet article ?"
      subtitle="Avant de réécrire une page, lis ses requêtes Search Console depuis ton éditeur. Choisis la configuration de Claude Code ou de Cursor, puis teste la connexion sur un seul article."
      setupTitle="Configurer le serveur MCP de Gridar"
      steps={[
        {
          title: "Option A · Claude Code",
          body: "Depuis le projet, ajoute le serveur HTTP avec cette commande. Ouvre ensuite /mcp dans Claude Code et suis les instructions de connexion.",
          code: "claude mcp add --transport http gridar https://mcp.gridar.app/mcp",
        },
        {
          title: "Option B · Cursor",
          body: "Dans .cursor/mcp.json, ajoute l’entrée gridar à mcpServers. Garde les autres serveurs si ce fichier existe déjà. Autorise la connexion à ton compte Gridar.",
          code: "{\n  \"mcpServers\": {\n    \"gridar\": {\n      \"url\": \"https://mcp.gridar.app/mcp\"\n    }\n  }\n}",
        },
        {
          title: "Teste le domaine et l’article",
          body: "Demande à ton agent d’utiliser gridar_list_sites pour trouver l’identifiant du site. Prends le slug d’un article publié et vérifie que Search Console est connecté. Remplace les deux exemples dans cette consigne.",
          code: "Pour atelier.example, appelle gridar_gsc_queries avec le slug choisir-un-comptoir et une période de 28 jours. Montre l’URL renvoyée, les requêtes, les clics, les impressions et la position moyenne. Ne modifie aucun fichier.",
        },
        {
          title: "Contrôle la réponse avant de coder",
          body: "Compare page_url à l’adresse publique. Si elle diffère, vérifie le domaine et le chemin du blogue. Si queries est vide, vérifie la période et la propriété Search Console avant de conclure à une absence de trafic.",
        },
      ]}
      sources={[
        { href: "https://code.claude.com/docs/en/mcp", label: "Configurer Claude Code" },
        { href: "https://cursor.com/guides/coding-agent-mcp", label: "Configurer Cursor" },
      ]}
      note="Cette lecture ne filtre pas les résultats par pays. Pour isoler le Canada, utilise le filtre géographique de Search Console."
      mockup={{
        client: "Cursor",
        prompt: "Sur les 28 derniers jours, quelle question revient pour mon guide des comptoirs ? Ne touche pas au code.",
        tool: "gridar_gsc_queries",
        answer: "Le guide apparaît pour « comptoir érable ou chêne ». La requête porte sur le choix du matériau.",
        details: [
          { title: "Article vérifié", detail: "atelier.example/blog/choisir-un-comptoir" },
          { title: "46 impressions et 2 clics", detail: "La position moyenne est de 8,3 sur la période, tous pays confondus." },
          { title: "Vérification dans le contenu", detail: "Regarde si le guide compare le prix et l’entretien des deux bois avant d’ajouter une section." },
        ],
      }}
      related={[
        { href: "/seo", label: "Comprendre le référencement" },
        { href: "/gridar-pour-claude", label: "Claude sans terminal" },
        { href: "/mcp", label: "Serveur MCP" },
      ]}
    />
  );
}
