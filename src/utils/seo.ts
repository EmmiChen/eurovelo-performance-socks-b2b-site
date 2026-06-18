import { withBase } from "./paths";

export function absoluteUrl(path = "/") {
  return new URL(withBase(path), "https://emmichen.github.io").toString();
}

export function siteTitle(page?: string) {
  return page ? `${page} | VeloFit Performance Socks` : "VeloFit Performance Socks";
}
