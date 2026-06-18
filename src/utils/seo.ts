export function absoluteUrl(path = "/") {
  return new URL(path, "https://example.com").toString();
}

export function siteTitle(page?: string) {
  return page ? `${page} | EuroVelo Performance Socks` : "EuroVelo Performance Socks";
}
