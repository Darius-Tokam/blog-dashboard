import { Search, TrendingUp, Eye, Users, Layers, Zap } from "lucide-react";
import type { ConnectorFeature } from "@/components/ConnectorPage";

/** Capacites exposees par le serveur MCP de Gridar, partagees par les pages connecteur. */
export const CONNECTOR_FEATURES: ConnectorFeature[] = [
  {
    icon: Search,
    title: "Auditer un site",
    desc: "Repère les points à vérifier et les données qui manquent au diagnostic.",
  },
  {
    icon: TrendingUp,
    title: "Suivre les positions Google",
    desc: "Lis la dernière position enregistrée par mot-clé et la date du relevé.",
  },
  {
    icon: Eye,
    title: "Mesurer la visibilité IA",
    desc: "Vérifie quelles marques figurent dans les réponses analysées.",
  },
  {
    icon: Users,
    title: "Analyser les concurrents",
    desc: "Compare les recherches où apparaissent ton site et ceux de tes concurrents.",
  },
  {
    icon: Layers,
    title: "Organiser le contenu",
    desc: "Regroupe les articles par sujet et repère les liens internes utiles.",
  },
  {
    icon: Zap,
    title: "Vérifier l’indexation",
    desc: "Distingue les pages connues de Google de celles qui figurent dans son index.",
  },
];
