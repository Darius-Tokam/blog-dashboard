import type { Metadata } from "next";
import { ConnectorPage } from "@/components/ConnectorPage";

export const metadata: Metadata = {
  title: "Connecteur MCP SEO pour ChatGPT, Claude et Cursor",
  description: "Choisis un assistant, connecte ton compte Gridar et vérifie le domaine utilisé pour tes analyses SEO. Premier essai en lecture seule.",
  alternates: { canonical: "/mcp" },
  openGraph: {
    title: "Connecteur MCP SEO pour ChatGPT, Claude et Cursor",
    description: "Choisis un assistant, connecte ton compte Gridar et vérifie le domaine utilisé pour tes analyses SEO. Premier essai en lecture seule.",
    url: "https://www.gridar.app/mcp",
    type: "website",
  },
};

export default function McpConnectorPage() {
  return (
    <ConnectorPage
      eyebrow="Serveur MCP de Gridar"
      title="Quel site ton assistant SEO analyse-t-il ?"
      subtitle="Quand tu gères plusieurs domaines, commence par vérifier celui que ton assistant voit dans Gridar. Tu peux faire ce premier test sans lancer d’audit ni publier de contenu."
      setupTitle="Choisir son assistant et vérifier le domaine"
      steps={[
        {
          title: "Choisis ton point de départ",
          body: "Dans Claude, pars des connecteurs pour lire tes positions. Dans ChatGPT, utilise les plugins pour examiner ton diagnostic. Pour travailler sur le code d’un article, choisis Cursor ou Claude Code.",
        },
        {
          title: "Ajoute le serveur distant",
          body: "Copie l’adresse HTTPS de Gridar dans la configuration MCP de ton assistant. Ouvre ensuite la connexion à Gridar et vérifie le compte affiché.",
        },
        {
          title: "Teste la connexion en lecture seule",
          body: "Si tu suis plusieurs sites, demande à l’assistant de te laisser choisir le domaine avant toute autre opération.",
          code: "Liste mes sites Gridar avec leur domaine et leur langue par défaut. Attends que je choisisse un site avant de continuer.",
        },
        {
          title: "Si ton site manque",
          body: "Compare le compte utilisé à celui du tableau de bord Gridar. Vérifie aussi les variantes avec et sans www. Arrête le test si le domaine ne correspond pas.",
        },
      ]}
      sources={[
        { href: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp", label: "Connecteurs Claude" },
        { href: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt", label: "Serveurs MCP dans ChatGPT" },
      ]}
      note="La liste des sites confirme l’accès au compte. Pour les impressions et les clics, le site doit aussi être relié à Search Console."
      mockup={{
        client: "ChatGPT",
        prompt: "Quel domaine dois-je choisir pour la boutique francophone de mon atelier ?",
        tool: "gridar_list_sites",
        answer: "Je vois deux sites sur ton compte. Lequel correspond à la boutique ?",
        details: [
          { title: "boutique.example", detail: "Nom du site dans Gridar · Boutique en ligne. Langue par défaut · français." },
          { title: "atelier.example", detail: "Nom du site dans Gridar · Atelier. Langue par défaut · anglais." },
          { title: "À confirmer", detail: "La langue seule ne permet pas de déduire le marché. Vérifie l’adresse de la boutique." },
        ],
      }}
      related={[
        { href: "/gridar-pour-chatgpt", label: "Diagnostic dans ChatGPT" },
        { href: "/gridar-pour-claude", label: "Positions dans Claude" },
        { href: "/gridar-pour-agent", label: "Cursor et Claude Code" },
        { href: "/seo", label: "Guide du SEO" },
      ]}
    />
  );
}
