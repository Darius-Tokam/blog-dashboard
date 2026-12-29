import type { Metadata } from "next";
import { ConnectorPage } from "@/components/ConnectorPage";

export const metadata: Metadata = {
  title: "Suivre ses positions Google dans Claude avec Gridar",
  description: "Retrouve la dernière position de tes mots-clés dans Claude ou Claude Desktop. Vérifie la date de chaque mesure avant de modifier une page.",
  alternates: { canonical: "/gridar-pour-claude" },
  openGraph: {
    title: "Suivre ses positions Google dans Claude avec Gridar",
    description: "Retrouve la dernière position de tes mots-clés dans Claude ou Claude Desktop. Vérifie la date de chaque mesure avant de modifier une page.",
    url: "https://www.gridar.app/gridar-pour-claude",
    type: "website",
  },
};

export default function GridarPourClaudePage() {
  return (
    <ConnectorPage
      eyebrow="Gridar pour Claude"
      title="Ta position Google est-elle encore à jour ?"
      subtitle="Tu as vu ton site en quatrième place. Avant de changer le titre de la page, demande à Claude quand Gridar a relevé cette position et si le résultat se répète."
      setupTitle="Lire les positions enregistrées dans Claude"
      steps={[
        {
          title: "Ajoute Gridar dans Claude ou Claude Desktop",
          body: "Ouvre Connecteurs, puis le menu d’ajout. Choisis un connecteur personnalisé et colle l’adresse du serveur. Si ton espace de travail limite les ajouts, vérifie les accès avec son administrateur.",
          code: "https://mcp.gridar.app/mcp",
        },
        {
          title: "Autorise le bon compte",
          body: "Sélectionne Gridar et connecte-toi. Dans une nouvelle conversation, demande la liste de tes sites. Vérifie le domaine avant de continuer.",
        },
        {
          title: "Compare les dates avant les rangs",
          body: "Remplace le domaine par le tien. Choisis une expression déjà suivie dans Gridar.",
          code: "Pour atelier.example, lis mes mots-clés suivis. Pour « armoires sur mesure Québec », donne la dernière position, la date du relevé et la langue. Signale les valeurs absentes. Ne lance aucune nouvelle recherche.",
        },
        {
          title: "Vérifie le marché",
          body: "La langue française ne suffit pas à situer une recherche au Canada. Vérifie le marché du suivi. Pour les clics au Canada, filtre le rapport de performances de Search Console par pays.",
        },
      ]}
      sources={[
        { href: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp", label: "Aide de Claude pour les connecteurs distants" },
      ]}
      note="Si le mot-clé manque dans la liste, vérifie d’abord qu’il fait partie du suivi du bon site."
      mockup={{
        client: "Claude",
        prompt: "Mon atelier est-il toujours quatrième pour « armoires sur mesure Québec » ? Utilise seulement les relevés enregistrés.",
        tool: "gridar_list_keywords",
        answer: "La dernière observation donne la quatrième place. Elle ne suffit pas à connaître le rang d’aujourd’hui.",
        details: [
          { title: "Date du relevé", detail: "Le 3 novembre, en français. Aucun relevé plus récent dans la liste." },
          { title: "Page cible", detail: "Le suivi ne précise pas d’adresse. Je ne peux pas attribuer ce rang à ta page d’accueil." },
          { title: "Avant de modifier le site", detail: "Vérifie la page qui reçoit les impressions pour cette recherche au Canada." },
        ],
      }}
      related={[
        { href: "/suivi-position-google-canada", label: "Suivi au Canada" },
        { href: "/gridar-pour-agent", label: "Claude Code et Cursor" },
        { href: "/mcp", label: "Choisir un connecteur" },
      ]}
    />
  );
}
