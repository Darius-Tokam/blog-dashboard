import { useEffect, useRef, useState, type FormEvent } from "react";
import { checkedHost, checkReport, type HomepageReport } from "@/lib/homepage-check";

export function useHomepageCheck(locale: "fr-CA" | "en-CA") {
  const t = (en: string, fr: string) => locale === "fr-CA" ? fr : en;
  const [value,setValue] = useState("");
  const [error,setError] = useState("");
  const [report,setReport] = useState<HomepageReport | null>(null);
  const [previous,setPrevious] = useState<HomepageReport | null>(null);
  const [loading,setLoading] = useState(false);
  const active = useRef<AbortController | null>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => () => active.current?.abort(), []);

  async function submit(e: FormEvent<HTMLFormElement>, target = value) {
    e.preventDefault();
    if (active.current) return;
    const domain = checkedHost(target);
    if (report && (!previous || report.date > previous.date)) setPrevious(report);
    setReport(null);
    if (!domain) {
      setError(t("Enter a domain like example.ca. Remove page paths, spaces and query strings.",
          "Entre un domaine comme atelier.ca, sans chemin, espace ni paramètre."));
      field.current?.focus();
      return;
    }
    const request = new AbortController();
    active.current = request;
    const timer = setTimeout(() => request.abort(), 22000);
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/public/homepage-check/", {
        method: "POST", body: JSON.stringify({domain}), headers: {"Content-Type": "application/json"},
        credentials: "omit", signal: request.signal,
      });
      if (!response.ok) {
        setError(response.status === 429 ? t("Too many checks. Wait one minute before trying again.",
          "Tu as atteint la limite. Attends une minute avant de réessayer.")
          : response.status === 422 ? t("We couldn’t read this homepage. Check that the public site opens over HTTPS and try again.",
          "Gridar n’a pas pu lire l’accueil. Vérifie que le site public s’ouvre en HTTPS.")
          : response.status === 400 ? t("Check the domain spelling and try again.",
          "Vérifie l’orthographe du domaine.")
          : t("The checker is unavailable. Please try again later.",
          "Le contrôle est indisponible. Réessaie plus tard."));
        return;
      }
      setReport(checkReport(await response.json(),domain));
    } catch {
      setError(request.signal.aborted ? t("The check timed out. Try again in a moment.",
          "Le site a mis trop de temps à répondre. Réessaie dans un instant.") : t("We couldn’t get a complete report. Try again in a moment.",
          "Gridar n’a pas reçu de rapport complet. Réessaie dans un instant."));
    } finally {
      clearTimeout(timer);
      active.current = null;
      setLoading(false);
    }
  }

  function edit(text: string) {
    setValue(text);
    setError("");
    setPrevious(null);
    setReport(null);
  }

  return { value, edit, field, error, loading, report, previous, submit };
}
