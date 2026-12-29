import type { Metadata } from "next";
import { ConnectorPage } from "@/components/ConnectorPage";

export const metadata: Metadata = {
  title: "Diagnostic SEO dans ChatGPT avec Gridar",
  description: "Connecte le serveur MCP de Gridar à ChatGPT. Distingue les mesures manquantes des problèmes confirmés avant de choisir une correction SEO.",
  alternates: { canonical: "/gridar-pour-chatgpt" },
  openGraph: {
    title: "Diagnostic SEO dans ChatGPT avec Gridar",
    description: "Connecte le serveur MCP de Gridar à ChatGPT. Distingue les mesures manquantes des problèmes confirmés avant de choisir une correction SEO.",
    url: "https://www.gridar.app/gridar-pour-chatgpt",
    type: "website",
  },
};

export default function GridarPourChatgptPage() {
  return (
    <ConnectorPage
      eyebrow="Gridar pour ChatGPT"
      title="Que corriger après un diagnostic SEO ?"
      subtitle="Un score faible peut venir d’une donnée manquante. Demande à ChatGPT de séparer les mesures absentes des problèmes que tu peux déjà corriger."
      setupTitle="Lire un diagnostic Gridar dans ChatGPT"
      steps={[
        {
          title: "Vérifie les droits de ton espace",
          body: "Dans ChatGPT, ouvre Plugins et utilise le bouton d’ajout pour choisir un serveur MCP personnalisé. Si cette option manque, vérifie les droits de ton compte ou demande à ton administrateur.",
        },
        {
          title: "Identifie le serveur",
          body: "Nomme la connexion Gridar et indique son adresse publique. Choisis OAuth, vérifie le domaine et les autorisations demandées avant de connecter ton compte.",
          code: "https://mcp.gridar.app/mcp",
        },
        {
          title: "Choisis le site à examiner",
          body: "Dans une conversation avec Gridar activé, demande la liste de tes sites. Remplace le domaine de cet exemple par celui que tu viens de vérifier.",
          code: "Lis le diagnostic de boutique.example avec gridar_site_seo_score. Sépare les contrôles réussis, les problèmes et les valeurs absentes. Propose une seule vérification. Ne change rien sur le site.",
        },
        {
          title: "Vérifie la page concernée",
          body: "Le score résume plusieurs contrôles du site. Pour une page absente de Google, compare l’adresse publiée avec celle que Google a choisie dans l’inspection d’URL de Search Console.",
        },
      ]}
      sources={[
        { href: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt", label: "Guide des serveurs MCP dans ChatGPT" },
      ]}
      note="La disponibilité des connexions personnalisées dépend du compte et des permissions de l’espace de travail."
      mockup={{
        client: "ChatGPT",
        prompt: "Le score SEO de ma boutique indique-t-il un problème de vitesse ?",
        tool: "gridar_site_seo_score",
        answer: "Le diagnostic ne contient aucune mesure de vitesse exploitable. Il signale en revanche un point à vérifier dans le contenu.",
        details: [
          { title: "Performance · non mesurée", detail: "Les données de performance manquent. Impossible de dire si les pages sont lentes." },
          { title: "Présentation de l’auteur · absente", detail: "Le profil ne contient pas de biographie. Vérifie qui signe les conseils de la boutique." },
          { title: "Search Console · connectée", detail: "Tu peux consulter les requêtes d’un article pour choisir lequel examiner en premier." },
        ],
      }}
      related={[
        { href: "/audit", label: "Vérifier une page" },
        { href: "/gridar-pour-claude", label: "Positions dans Claude" },
        { href: "/mcp", label: "Choisir un connecteur" },
      ]}
    />
  );
}
