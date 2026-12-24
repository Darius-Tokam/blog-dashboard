// Hosted content also contains absolute links to the old public origin.
// Preserve query strings, anchors, and third-party URLs.
export function marketingHref(href: string) {
  const local = href.replace(/^https?:\/\/(?:www\.)?gridar\.app(?=\/(?![\/\\])|$)/i, "") || "/";
  if (local === "/contact" || local === "/contact/") return "/#contact";
  return local;
}
