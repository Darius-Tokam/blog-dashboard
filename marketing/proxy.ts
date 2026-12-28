import { NextRequest, NextResponse } from "next/server";

/**
 * Trailing-slash normalization for PAGE routes only (Next 16 "proxy" file,
 * the renamed middleware convention).
 *
 * next.config.ts sets skipTrailingSlashRedirect: true because the
 * automatic 308 (slashed -> slashless) ran before the /api rewrite and
 * ping-ponged with Django's APPEND_SLASH 301 (slashless -> slashed),
 * producing ERR_TOO_MANY_REDIRECTS on every API call.
 *
 * This proxy restores the old behavior for everything EXCEPT the paths
 * proxied to Django, which must keep their trailing slashes intact.
 *
 * Gotcha: request.nextUrl.pathname strips the trailing slash and keeps it
 * as internal state, so detection MUST read the raw request.url instead.
 */
// Only public marketing pages move to www. Authentication, callbacks,
// reports and all Django requests must keep their origin.
const MARKETING = /^\/(?:$|(?:blog|docs|tools)(?:\/|$)|(?:seo|en\/(?:seo|tools)|seo-checker|canadian-seo|seo-bilingue-canada|api-docs|audit|mcp|privacy|terms|sitemap\.xml|robots\.txt|llms\.txt)$|(?:audit-|calculateur-|gridar-|logiciel-|rapport-seo-|redaction-seo-|referencement-|seo-automatique-|suivi-position-)[a-z0-9-]+$)/;

export function proxy(request: NextRequest) {
  const url = new URL(request.url);
  if (/^\/(api|admin|accounts)(\/|$)/.test(url.pathname)) return NextResponse.next();
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const read = request.method === "GET" || request.method === "HEAD";
  // Next can expose the internal listener as request.url on a proxy.
  // Check the incoming host exactly and always use a fixed public target.
  const host = (request.headers.get("host") ?? url.host).toLowerCase();
  const alias = read && host === "gridar.app" && MARKETING.test(path);
  if (alias) {
    url.protocol = "https:";
    url.hostname = "www.gridar.app";
    url.port = "";
  }
  if (alias || path !== url.pathname) {
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Skip Next internals and static assets entirely.
  matcher: ["/((?!_next/|favicon|icons/|brand/).*)"],
};
