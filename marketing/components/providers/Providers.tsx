"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { QueryProvider } from "./QueryProvider";

// These self-contained guides, calculators and datasets have no useAuth
// consumers. Keep the session client out of their initial JS and leave
// session restoration enabled by default everywhere else.
const standalone = new Set([
  "/seo", "/en/seo",
  "/tools/services-seo-canada", "/tools/seo-services-canada",
  "/seo-bilingue-canada", "/canadian-seo",
]);
const AuthProvider = dynamic(() =>
  import("@/context/AuthContext").then((mod) => mod.AuthProvider)
);

export function Providers({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <QueryProvider>
      {standalone.has(path) ? children : <AuthProvider>{children}</AuthProvider>}
    </QueryProvider>
  );
}
